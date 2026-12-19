import { Reindeer } from './art';
import styles from './scenes.module.scss';

// Santa and three reindeer crossing from the moon's side. Drawn for this site
export default function SantaFlight({ onDone }: { onDone: () => void }) {
    return (
        <div className={styles.flight} data-santa onAnimationEnd={(event) => { if (event.target === event.currentTarget) onDone(); }}>
            <svg viewBox="0 -10 300 96">
                <path d="M16 46 Q110 66 232 44" fill="none" stroke="#c9a06a" strokeWidth="1.5" />
                <Reindeer x={0} legs={styles.legs} />
                <Reindeer x={66} legs={styles.legs} />
                <Reindeer x={132} legs={styles.legs} />
                {/* the sleigh, its sack and its driver */}
                <circle cx="272" cy="30" r="17" fill="#7a5a34" />
                <path d="M267 14 q5 7 11 0" fill="none" stroke="#e8c24a" strokeWidth="2" />
                <circle cx="238" cy="36" r="13" fill="#c0392b" />
                <circle cx="234" cy="20" r="7.5" fill="#e5a57c" />
                <path d="M227 22 Q229 37 238 36 Q244 30 241 22 Q235 28 227 22 Z" fill="#f4f4f6" />
                <path d="M226 17 Q231 3 244 9 L250 20 L241 16 Z" fill="#c0392b" />
                <path d="M226.5 17 H243" stroke="#f4f4f6" strokeWidth="3" strokeLinecap="round" />
                <circle cx="250" cy="20" r="3" fill="#f4f4f6" />
                <path d="M229 36 L214 42" stroke="#c0392b" strokeWidth="6" strokeLinecap="round" />
                <path d="M212 40 Q214 62 238 62 H270 Q288 60 290 34 Q280 46 262 42 H226 Q214 46 212 40 Z" fill="#b02d24" />
                <path d="M214 72 H276 Q294 72 294 58 M228 62 L224 72 M266 62 L270 72" fill="none" stroke="#e8c24a" strokeWidth="3.5" strokeLinecap="round" />
                <g className={styles.sparkle} fill="#ffe9a8">
                    <circle cx="296" cy="46" r="2" />
                    <circle cx="288" cy="70" r="1.5" />
                    <circle cx="298" cy="18" r="1.2" />
                </g>
            </svg>
        </div>
    );
}
