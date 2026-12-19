// Palm fronds, worked out from the curve of each one's spine
export type Point = [number, number];
export type Frond = { bend: Point; tip: Point };

export const along = (from: Point, { bend, tip }: Frond, t: number): Point => [0, 1].map((i) =>
    (1 - t) * (1 - t) * from[i] + 2 * (1 - t) * t * bend[i] + t * t * tip[i]) as Point;

const round = (value: number) => Math.round(value * 10) / 10;

/** A frond with a jagged edge, `width` across each side at its widest, sagging under its own weight. */
export function leaf(crown: Point, frond: Frond, width: number) {
    const sides: Point[][] = [[], []];
    const steps = 18;
    for (let step = 1; step < steps; step++) {
        const t = step / steps;
        const [x, y] = along(crown, frond, t);
        const [ax, ay] = along(crown, frond, Math.min(1, t + 0.02));
        const length = Math.hypot(ax - x, ay - y) || 1;
        const [fx, fy] = [(ax - x) / length, (ay - y) / length];
        // every other point drawn in, which leaves leaflets sticking out
        const reach = width * Math.sin(Math.PI * t) ** 0.7 * (step % 2 ? 1 : 0.35);
        const lean = step % 2 ? 7 : 0;
        [-1, 1].forEach((side, i) => sides[i].push([
            round(x - fy * side * reach + fx * lean),
            round(y + fx * side * reach + fy * lean + reach * 0.3),
        ]));
    }
    return `M${[crown, ...sides[0], frond.tip, ...sides[1].reverse()].map((p) => p.join(' ')).join(' L')} Z`;
}

export const spine = (crown: Point, { bend, tip }: Frond) => `M${crown.join(' ')} Q${bend.join(' ')} ${tip.join(' ')}`;
