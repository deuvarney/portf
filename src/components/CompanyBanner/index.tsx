import Banner from '@/components/Banner';
import { WorkHistoryItem } from '@/types/types';
import { morphKey } from '@/utils/morph';

type CompanyBannerProps = {
    company: WorkHistoryItem;
    title: string;
    titleMorph: string;
    details: string[];
};

// The banner shared by a company's page and its role pages
export default function CompanyBanner({ company, ...heading }: CompanyBannerProps) {
    const { images, logo, urlPath } = company;

    return (
        <Banner
            {...heading}
            image={images.largeBackground}
            positionX={images.largePositionFocus}
            logo={images.largeLogo}
            tile={logo}
            logoMorph={morphKey.logo(urlPath)}
            morph={morphKey.banner(urlPath)}
            priority
        />
    );
}
