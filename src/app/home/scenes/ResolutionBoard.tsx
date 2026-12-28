import type { Resolution } from './lines';
import styles from './newYear.module.scss';

// the checklist's boxes: still to do, done, failed, and somewhere in between
const MARKS: Record<Resolution['mark'], string> = { ' ': '[ ]', x: '[x]', '!': '[!]', '~': '[~]' };

// A terminal on the hill with the resolutions on it, written line by line as the character gets to each
// one. `shown` is how many have been said. After the last, the commit: made on the 31st, put off after
export default function ResolutionBoard({ year, items, shown, after }: { year: string; items: Resolution[]; shown: number; after: boolean }) {
    const done = shown >= items.length;
    return (
        <div className={styles.board} aria-hidden="true">
            <div className={styles.boardBar}>
                <i /><i /><i />
                <span>resolutions_{year}.md</span>
            </div>
            <ul>
                {items.slice(0, shown).map((one) => (
                    <li key={one.item} data-mark={one.mark}>
                        <b>{MARKS[one.mark]}</b> <span>{one.item}</span>
                    </li>
                ))}
            </ul>
            <p>
                <span>$ </span>
                {done ? <span key="commit" className={styles.typed}>{after ? 'git stash # for later' : `git commit -m "${year}"`}</span> : null}
                <em />
            </p>
        </div>
    );
}
