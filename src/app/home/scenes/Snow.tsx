import styles from './scenes.module.scss';

// three sheets of flakes at different depths, sliding down
export default function Snow() {
    return (
        <div className={styles.snow}>
            <i /><i /><i />
        </div>
    );
}
