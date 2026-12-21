import { renderSocialImage, socialImageSize } from './socialImage';

export const alt = 'Deuvarney, software engineer: portfolio';
export const size = socialImageSize;
export const contentType = 'image/png';

export default function Image() {
    return renderSocialImage();
}
