import { images } from './images';

export interface DistrictImage {
  name: string;
  nameMr: string;
  crop: string;
  cropMr: string;
  url: string;
  alt: string;
}

export const districtGallery: DistrictImage[] = [
  {
    name: 'Nashik',
    nameMr: 'नाशिक',
    crop: 'Onion',
    cropMr: 'कांदा',
    url: images.onions,
    alt: 'Freshly harvested red onions ready for market',
  },
  {
    name: 'Nashik',
    nameMr: 'नाशिक',
    crop: 'Grapes',
    cropMr: 'द्राक्षे',
    url: images.grapes,
    alt: 'Green grape clusters growing in a vineyard',
  },
  {
    name: 'Kolhapur',
    nameMr: 'कोल्हापूर',
    crop: 'Sugarcane',
    cropMr: 'ऊस',
    url: images.sugarcane,
    alt: 'Farmer harvesting sugarcane in the field',
  },
  {
    name: 'Yavatmal',
    nameMr: 'यवतमाळ',
    crop: 'Cotton & Soybean',
    cropMr: 'कापूस व सोयाबीन',
    url: images.soybean,
    alt: 'Lush green soybean field stretching to the horizon',
  },
  {
    name: 'Pune',
    nameMr: 'पुणे',
    crop: 'Drip irrigation',
    cropMr: 'ठिबक सिंचन',
    url: images.drip,
    alt: 'Young vegetable plants growing with drip irrigation',
  },
  {
    name: 'State-wide',
    nameMr: 'संपूर्ण राज्य',
    crop: 'Sowing season',
    cropMr: 'पेरणी हंगाम',
    url: images.ploughing,
    alt: 'Farmer plowing a field with oxen under a clear sky',
  },
];
