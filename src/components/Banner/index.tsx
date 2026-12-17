import Image from 'next/image';
import ParallaxImage from './ParallaxImage';
import styles from './styles.module.scss';

type BannerProps = {
    title: string;
    image: string;
    positionX?: string;
    details: string[];
    logo?: string;
    // small square logo, shown above the title when there is no `logo`
    tile?: string;
    logoMorph?: string;
    // data-morph values shared with the pages that lead here
    morph?: string;
    titleMorph?: string;
};

export default function Banner({ title, image, positionX = '50', details, logo, tile, logoMorph, morph, titleMorph }: BannerProps) {
    return (
        <div data-photo data-morph={morph} className={styles.banner}>
            <ParallaxImage className={styles.image} src={image} positionX={positionX} />
            {logo && (
                <div className={styles.logoRow} data-enter="1">
                    <img className={styles.logo} data-morph={logoMorph} src={logo} alt={`${title} logo`} />
                </div>
            )}
            <div className={styles.content} data-enter="2">
                {!logo && tile && (
                    <div className={styles.tile} data-morph={logoMorph}>
                        <Image src={tile} alt="" fill sizes="56px" />
                    </div>
                )}
                <h1 className={styles.title} data-morph={titleMorph}>{title}</h1>
                <p className={styles.details}>{details.filter(Boolean).join('  ·  ')}</p>
            </div>
        </div>
    );
}
