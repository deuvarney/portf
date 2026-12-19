import { Cabin, Cane, Sign, Snowman } from './art';
import type { ItemId } from './rules';
import styles from './scenes.module.scss';

// narrow windows draw everything a little smaller
const at = (left: string, width: number) => ({ left, width: `calc(${width}px * var(--grow))` });

// What stands on the hill over the holidays, as far as the rules allow
export default function Village({ things }: { things: ItemId[] }) {
    return (
        <div className={styles.village}>
            {things.includes('canes') && (
                <>
                    <Cane className={styles.prop} style={at('31%', 22)} />
                    <Cane className={styles.prop} style={at('47%', 22)} />
                </>
            )}
            {/* just clear of the owl's tree, and as tall on a narrow window */}
            {things.includes('snowman') && <Snowman className={styles.prop} style={{ left: '22%', width: 80 }} />}
            {things.includes('cabin') && <Cabin className={styles.prop} style={at('67%', 150)} glow={styles.window} />}
            {things.includes('sign') && <Sign className={styles.prop} style={at('55%', 84)} />}
        </div>
    );
}
