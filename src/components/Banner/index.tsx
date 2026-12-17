import ParallaxImage from './ParallaxImage';
import styles from './styles.module.scss';

type BannerProps = {
    title: string;
    image: string;
    positionX?: string;
    details: string[];
    logo?: string;
};

export default function Banner({ title, image, positionX = '50', details, logo }: BannerProps) {
    return (
        <div data-photo className={styles.banner}>
            <ParallaxImage className={styles.image} src={image} positionX={positionX} />
            {logo && (
                <div className={styles.logoRow} data-enter="1">
                    <img className={styles.logo} src={logo} alt={`${title} logo`} />
                </div>
            )}
            <div className={styles.content} data-enter="2">
                <h1 className={styles.title}>{title}</h1>
                <p className={styles.details}>{details.filter(Boolean).join('  ·  ')}</p>
            </div>
        </div>
    );
}
