import { repoSlug, upcomingGroups, type UpcomingGroup, type UpcomingItem } from './items';

// Reads the open issues labeled `upcoming` from GitHub and shapes them like the lines in
// items.ts. Anything unexpected (no network, a rate limit, a bad reply, no issues) returns the
// lines in items.ts instead, so the page always has something to show.
//
// What an issue contributes:
//   title    the issue title without "Follow-up:", or the `Title:` line in its "Upcoming" section
//   details  the bullets in its "## Upcoming" section
//   group    its `group: <id>` label (no label, or an unknown one: "Also planned")
// Everything is shown as plain text.

const endpoint = `https://api.github.com/repos/${repoSlug}/issues?labels=upcoming&state=open&per_page=100`;
const maxDetails = 8;
const maxLength = 220;

type ApiIssue = {
    number: number;
    title: string;
    body?: string | null;
    labels?: ({ name?: string } | string)[];
    pull_request?: unknown;
};

const extra: UpcomingGroup = {
    id: 'more',
    title: 'Also planned',
    blurb: 'Not sorted into a group yet.',
    items: [],
};

// links, emphasis and code marks become plain words (React escapes any markup that is left)
const plain = (text: string) =>
    text
        .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/[`*_~]/g, '')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, maxLength);

const upcomingSection = (body: string) => {
    const lines = body.replace(/\r/g, '').split('\n');
    const start = lines.findIndex((line) => /^#{1,6}\s*upcoming\s*$/i.test(line.trim()));
    if (start < 0) return [];
    const rest = lines.slice(start + 1);
    const end = rest.findIndex((line) => /^#{1,6}\s/.test(line.trim()));
    return end < 0 ? rest : rest.slice(0, end);
};

const toItem = ({ number, title, body }: ApiIssue): UpcomingItem | null => {
    const section = upcomingSection(body ?? '');
    const custom = section.map((line) => line.match(/^\s*title:\s*(.+)$/i)?.[1]).find(Boolean);
    const derived = plain(title.replace(/^follow-up:\s*/i, ''));
    const shortTitle = custom ? plain(custom) : derived.charAt(0).toUpperCase() + derived.slice(1);
    if (!shortTitle) return null;
    const details = section
        .map((line) => line.match(/^\s*[-*]\s+(?:\[[ xX]\]\s+)?(.+)$/)?.[1])
        .filter((line): line is string => !!line)
        .map(plain)
        .filter(Boolean)
        .slice(0, maxDetails);
    return {
        issue: number,
        title: shortTitle,
        ...(details.length ? { details } : {}),
    };
};

const groupOf = ({ labels }: ApiIssue) => {
    for (const label of labels ?? []) {
        const name = typeof label === 'string' ? label : label.name;
        const match = name?.match(/^group:\s*(.+)$/i);
        if (match) return match[1].trim().toLowerCase();
    }
    return undefined;
};

// issues keep the order they have in items.ts; new ones follow, oldest first
const order = new Map(upcomingGroups.flatMap(({ items }) => items).map(({ issue }, index) => [issue, index]));
const rank = (issue: number) => order.get(issue) ?? Number.MAX_SAFE_INTEGER;

export async function getUpcomingGroups(): Promise<UpcomingGroup[]> {
    try {
        const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
        // optional: a token with no scopes lifts the limit of 60 requests an hour per address
        if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
        const response = await fetch(endpoint, {
            headers,
            next: { revalidate: 3600 },
            signal: AbortSignal.timeout(5000),
        });
        if (!response.ok) return upcomingGroups;
        const issues: unknown = await response.json();
        if (!Array.isArray(issues)) return upcomingGroups;

        const known = new Map(upcomingGroups.map((group) => [group.id, { ...group, items: [] as UpcomingItem[] }]));
        const others: UpcomingItem[] = [];
        let count = 0;
        for (const issue of issues as ApiIssue[]) {
            if (typeof issue?.number !== 'number' || typeof issue.title !== 'string' || issue.pull_request) continue;
            const item = toItem(issue);
            if (!item) continue;
            count += 1;
            (known.get(groupOf(issue) ?? '')?.items ?? others).push(item);
        }
        if (!count) return upcomingGroups;

        const sort = (items: UpcomingItem[]) =>
            items.sort((a, b) => rank(a.issue) - rank(b.issue) || a.issue - b.issue);
        const groups = [...Array.from(known.values()), { ...extra, items: others }];
        groups.forEach((group) => sort(group.items));
        return groups.filter((group) => group.items.length);
    } catch {
        return upcomingGroups;
    }
}
