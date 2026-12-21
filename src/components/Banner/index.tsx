import Image from 'next/image';
import { asset } from '@/utils/asset';
import ParallaxImage from './ParallaxImage';
import styles from './styles.module.scss';

type BannerProps = {
    title: string;
    image: string;
    positionX?: string;
    details: string[];
    logo?: string;
    // small square company logo, shown above the title
    tile?: string;
    logoMorph?: string;
    // data-morph values shared with the pages that lead here
    morph?: string;
    titleMorph?: string;
    // the picture is the first thing on the page: fetch it early
    priority?: boolean;
};

export default function Banner({ title, image, positionX = '50', details, logo, tile, logoMorph, morph, titleMorph, priority }: BannerProps) {
    return (
        <div data-photo data-morph={morph} className={styles.banner}>
            <ParallaxImage className={styles.image} src={asset(image)} positionX={positionX} priority={priority} />
            {logo && (
                <div className={styles.logoRow} data-enter="1">
                    <img className={styles.logo} src={asset(logo)} alt={`${title} logo`} />
                </div>
            )}
            <div className={styles.content} data-enter="2">
                {tile && (
                    <div className={styles.tile} data-morph={logoMorph}>
                        <Image src={asset(tile)} alt="" fill sizes="56px" />
                    </div>
                )}
                <h1 className={styles.title} data-morph={titleMorph}>{title}</h1>
                <p className={styles.details}>{details.filter(Boolean).join('  ·  ')}</p>
            </div>
        </div>
    );
}
