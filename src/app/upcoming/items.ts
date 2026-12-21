// What is planned for the site, shown on /upcoming. Each item is a GitHub issue (or the pull
// request in review). Keep it in step with the issues: add a line when a "Follow-up" issue is
// opened, and remove it when the change is merged.
//
// An item has a short title and, under it, what is left to do as sub-bullets (`details`).
// Say what is already done in a detail that starts "Already done:".

export const repo = 'https://github.com/deuvarney/portf';

export type UpcomingItem = {
    issue: number;
    title: string;
    details?: string[];
    // for something that isn't an issue, such as a pull request
    href?: string;
};

export type UpcomingGroup = {
    id: string;
    title: string;
    blurb: string;
    items: UpcomingItem[];
};

export const upcomingGroups: UpcomingGroup[] = [
    {
        id: 'review',
        title: 'In review',
        blurb: 'Written, checked, and waiting for a merge.',
        items: [
            {
                issue: 74,
                title: 'Production readiness',
                href: `${repo}/pull/74`,
                details: [
                    'Search and sharing metadata, a sitemap and robots.txt',
                    'Security headers, and a build key so replaced pictures show after a deploy',
                    'Accessibility: skip link, focus ring, contrast and error pages',
                    'Lighter pictures, including the banners',
                ],
            },
        ],
    },
    {
        id: 'visitors',
        title: 'Friendlier for visitors',
        blurb: 'Making the site easier to read, understand and use, whoever is visiting.',
        items: [
            {
                issue: 76,
                title: 'Text size controls (+/-)',
                details: [
                    'Bigger, smaller and reset, without using the browser\u2019s zoom',
                    'Remembered between visits, and applied before the page first shows',
                    'Checked at the largest size on every page and on a small phone',
                ],
            },
            {
                issue: 77,
                title: 'Language selection',
                details: [
                    'Choose the languages',
                    'Decide whether only the interface is translated, or the content too',
                    'Decide what happens to the jokes',
                ],
            },
            {
                issue: 67,
                title: 'A way to pause the sky and the rotating words',
                details: [
                    'Pauses the sky, the rotating words, the character and the nudges',
                    'Remembers the choice',
                ],
            },
            {
                issue: 75,
                title: 'A changelog dialog for critical UI changes',
                details: [
                    'Opens once per critical change, and never on a first visit',
                    'Never blocks: a close button, Escape or a click outside dismisses it',
                ],
            },
            {
                issue: 79,
                title: 'Make the skill chips look like labels, not links',
                details: [
                    'Visitors take them for buttons, because they look like the pill buttons',
                    'Try a few looks on the homepage, then apply the choice everywhere chips are used',
                ],
            },
            { issue: 28, title: 'Fix: the mobile menu stays open after pressing Back', details: ['The page scroll also stays locked until the menu is closed'] },
            {
                issue: 32,
                title: 'A nav highlight that slides to the page you chose',
                details: [
                    'Slides on click and on back and forward',
                    'Nested pages keep \u201cWork History\u201d highlighted',
                    'No sliding when reduced motion is on',
                ],
            },
            {
                issue: 31,
                title: 'More clickable images on the work history pages',
                details: [
                    'The logo on a company or role banner opens the company',
                    'A larger view of a project\u2019s image',
                    'Already done: the logos on the work history timeline',
                ],
            },
        ],
    },
    {
        id: 'sky',
        title: 'The homepage sky',
        blurb: 'More weather, more characters, more reasons to leave the tab open.',
        items: [
            {
                issue: 52,
                title: 'New Year\u2019s fireworks and countdown',
                details: [
                    'Fireworks around New Year\u2019s Eve',
                    'A countdown to midnight, by the visitor\u2019s clock',
                    'A New Year line and outfit',
                    'Wanted before December 31',
                ],
            },
            {
                issue: 45,
                title: 'More sky scenes',
                details: [
                    'A train of satellites crossing the sky',
                    'A rocket launching, and being caught on the way back',
                    'An eclipse',
                    'Aliens abducting a cow or a person, at night',
                    'A campfire with a marshmallow, a hot-air balloon, paper lanterns',
                    'A plane towing a banner with a bad joke',
                    'A passing shower, then a rainbow',
                    'Already done: the northern lights',
                ],
            },
            {
                issue: 50,
                title: 'More winter extras',
                details: [
                    'A gingerbread house and a small North Pole village',
                    'Lights on the trees, and hats on the owls',
                    'Already done: snow, outfits, candy canes, the snowman and the North Pole sign',
                ],
            },
            {
                issue: 51,
                title: 'More holiday reactions',
                details: [
                    'A dropped present, and a walking snowman',
                    'Already done: Santa\u2019s flyby, the whistled tree, the tropical and North Pole scenes, and Flurry',
                ],
            },
            {
                issue: 57,
                title: 'Rain and other weather',
                details: ['Already done: snow, and snow lying on the ground'],
            },
            {
                issue: 60,
                title: 'Important events override what the characters are doing',
                details: [
                    'Each event gets a priority, and a higher one interrupts comments, gestures and eyes',
                    'While Santa is overhead, the character reacts in every scene, and so does Flurry',
                    'When it ends, carry on where the scene left off, or say goodbye',
                ],
            },
            {
                issue: 53,
                title: 'Let the character touch the sun and the moon',
                details: [
                    'Reach for the sun, pull back and complain about the heat',
                    'Touch the moon and spin it',
                ],
            },
            { issue: 54, title: 'A jetpack to the moon', details: ['The character puts one on, flies off and shrinks into the moon, at night'] },
            {
                issue: 55,
                title: 'A scene editor, and an easter egg',
                details: [
                    'A selector and editor for scenes',
                    'A way in that is easy to miss, such as clicking an owl three times',
                ],
            },
            {
                issue: 58,
                title: 'Choose whether the trees and owls show',
                details: [
                    'Show or hide the trees, and the owls apart from their trees',
                    'The same switches on the scene preview page',
                ],
            },
            {
                issue: 49,
                title: 'A lighter version of the scenes for slow machines',
                details: [
                    'Just the character and the village: no snow, northern lights or Santa',
                    'Decided by timing frames for about a second, not by counting cores',
                    'Already done: the scene manager',
                ],
            },
            {
                issue: 61,
                title: 'Fix: the moon\u2019s reflection appears before the moon arrives',
                details: ['On the tropical scene when switching to night; the sun\u2019s reflection at twilight is set up the same way'],
            },
            { issue: 19, title: 'A flashlight that follows the mouse in night mode', details: ['Light up the area around the cursor', 'Decide what touch screens get'] },
            { issue: 36, title: 'Tilt the scene with a phone\u2019s accelerometer', details: ['Needs a visible button on iPhone, which asks permission from a tap'] },
            {
                issue: 44,
                title: 'More nudges',
                details: [
                    'The name in the header, \u201cView my work\u201d, and \u201cTry it\u201d and \u201cCode\u201d on the projects page',
                    'More moves than peek, swing, slump and shake',
                ],
            },
        ],
    },
    {
        id: 'pages',
        title: 'Pages',
        blurb: 'Smaller things you would notice while clicking around.',
        items: [
            {
                issue: 40,
                title: 'An animated 404 page',
                details: [
                    'Works in all three themes and on phones',
                    'A still picture when reduced motion is on',
                    'The message and both buttons stay easy to find',
                ],
            },
            { issue: 27, title: 'Decide whether Lessard Design\u2019s banner keeps its long logo' },
        ],
    },
    {
        id: 'speed',
        title: 'Speed and polish',
        blurb: 'Making it lighter and smoother.',
        items: [
            {
                issue: 69,
                title: 'Serve pages as static files',
                details: [
                    'Apply the saved theme before the first paint, so there is no flash',
                    'Decide what a first-time visitor gets',
                ],
            },
            {
                issue: 25,
                title: 'Image placeholders and sizes that fit each screen',
                details: ['A placeholder while a picture loads', 'Sizes that fit for the project pictures and logos'],
            },
            {
                issue: 62,
                title: 'Find where tablets stutter',
                details: [
                    'Reproduce the Work History stutter on an iPad and an Android tablet',
                    'Separate page load, the sun or moon arriving, the scene loading and steady running',
                ],
            },
            {
                issue: 56,
                title: 'Keep scene size and processor cost in check',
                details: ['Compare page sizes as scenes are added', 'Measure the cost on a slower machine'],
            },
            { issue: 71, title: 'Scroll-driven animations for the reveal and banner parallax', details: ['Less script on the page, kept for browsers that lack support'] },
            { issue: 72, title: 'A native <details> for project info' },
            { issue: 70, title: 'Try the Popover API for the mobile menu' },
            { issue: 65, title: 'content-visibility for long pages' },
        ],
    },
    {
        id: 'under-the-hood',
        title: 'Under the hood',
        blurb: 'The unglamorous parts that keep the rest working.',
        items: [
            {
                issue: 24,
                title: 'Automated tests',
                details: [
                    'Smoke tests for each page, in Chrome, Firefox and Safari',
                    'Interactions, layout and reduced motion',
                    'Unit tests for the work history and project data',
                ],
            },
            { issue: 73, title: 'Lint and a production build on every pull request' },
            { issue: 68, title: 'Move to Next.js 15.5 for the remaining security advisories' },
            { issue: 26, title: 'Dependabot', details: ['Settle on one package manager first'] },
            {
                issue: 12,
                title: 'Dependencies, lockfiles and the README',
                details: [
                    'Keep one lockfile',
                    'Remove unused code and dependencies',
                    'Replace the default README',
                    'Already done: the Next.js upgrade, in the pull request above',
                ],
            },
            { issue: 21, title: 'Storybook', details: ['Stories for the shared components, in all three themes'] },
            { issue: 22, title: 'Project documentation', details: ['A real README, and how to add work history and projects'] },
            { issue: 66, title: 'Decide on a service worker', details: ['Leaning no: the pictures are cached by headers, and a service worker would fight the theme cookie'] },
        ],
    },
    {
        id: 'content',
        title: 'Content',
        blurb: 'The words and the facts.',
        items: [
            {
                issue: 9,
                title: 'Improve the portfolio\u2019s content',
                details: [
                    'A downloadable resume',
                    'Personal contributions and measurable results, not company blurbs',
                    'Different summaries for the Principal and Senior roles',
                    'Check the project descriptions against the code',
                ],
            },
            {
                issue: 4,
                title: 'Fix two facts',
                details: [
                    'MicroStrategy Software Engineer II overlaps other roles: confirm the real start date',
                    'The Prime Cube It blog link returns 404',
                ],
            },
        ],
    },
];
