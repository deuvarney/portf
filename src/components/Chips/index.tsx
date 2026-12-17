import ui from '@/styles/ui.module.scss';

export default function Chips({ items, variant }: { items: (string | number)[], variant?: 'year' }) {
    if (!items.length) return null;
    return (
        <ul className={variant === 'year' ? ui.yearChips : ui.chips}>
            {items.map((item) => <li key={item}>{item}</li>)}
        </ul>
    );
}
