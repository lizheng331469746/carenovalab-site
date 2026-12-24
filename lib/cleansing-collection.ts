import type { Product } from './products';
import { makeupRemoverDetails } from './product-detail/makeup-removers';
const image = (name: string) => `/images/products/cleansing/${name}.webp`;
const make = (name: string, slug: string, description: string, texture: string, moq = '1,000 pcs起', size = 'Custom options available'): Product => ({ name, description, image: image(`${slug}-01-main`), tags: ['Facial Cleanser', 'OEM / ODM', 'Formula direction'], moq, details: { overview: description, highlights: [{ title: 'Formula direction', description: 'A development concept based on the reference ingredient direction. Final composition and performance require sample confirmation.' }, { title: 'Sensory profile', description: texture }, { title: 'Private label ready', description: 'Customize formula, texture, color, fragrance, capacity, packaging and label for your target market.' }], texture, sensoryExperience: texture, size, packaging: 'Custom packaging, capacity, decoration and label artwork are available; final options are confirmed by project.', ingredientDirection: 'Reference INCI and key ingredients are provided for development direction only; they do not represent a factory-confirmed formula.', customization: ['Formula, texture, color and fragrance', 'Capacity, packaging and decoration', 'Brand artwork, label and market documentation'] } });
export const cleansingProducts: Product[] = [
  make('Amino Acid Cleanser', 'amino-acid-cleanser', 'An amino acid facial cleanser development concept with salicylic acid and fermented ingredients for a gentle, creamy micro-foaming daily wash.', 'A smooth cream develops into a fine microfoam with water, spreading easily and rinsing cleanly.', '1,000 pcs起', '120 ml（对标规格，定制待确认）'),
  make('Foaming Cleanser', 'foaming-cleanser', 'A lightweight foaming face wash development concept for daily cleansing and a fresh, moisture-conscious finish.', 'A lightweight liquid lathers into soft foam and leaves a clean, fresh rinsed finish.', '1,000 pcs起', '200 / 400 ml（对标规格，定制待确认）'),
  make('Cream Cleanser', 'cream-cleanser', 'A creamy facial cleanser development concept for dry-skin and moisture-focused collections.', 'A creamy emulsion glides over damp skin with minimal foam and rinses with a soft, cushioned feel.', '1,000 pcs起', '200 / 400 ml（对标规格，定制待确认）'),
  make('Ginseng Cream Cleanser', 'ginseng-cream-cleanser', 'A ginseng cream cleanser development concept for premium botanical skincare collections.', 'A velvety cream becomes dense, delicate foam when mixed with water.', '1,000 pcs起', '150 g（对标规格，定制待确认）'),
  make('Golden Pearl Cleanser', 'golden-pearl-cleanser', 'A golden pearl cleanser development concept with a champagne-gold visual direction and rich foaming cream.', 'A soft, champagne-toned cream with a fine pearlescent sheen is intended to transform into rich foam.', '1,000 pcs起', '100 g（对标规格，定制待确认）'),
  make('Amino Acid Cleansing Nectar', 'amino-acid-cleansing-nectar', 'A golden cleansing nectar development concept with bee-derived extracts and humectants.', 'A glossy, honey-like liquid spreads smoothly and transforms into light foam with water.', '按项目确认', '150 ml（对标规格，定制待确认）'),
  make('Golden Silk Cleanser', 'golden-silk-cleanser', 'A flowing golden silk cleanser development concept designed to showcase pearlescent reflections in transparent packaging.', 'A flowing, lustrous liquid reveals soft gold reflections and turns into a gentle lather.', '1,000 pcs起', '200 ml（对标规格，定制待确认）'),
  make('Lime Amino Cleanser', 'lime-amino-cleanser', 'A citrus-inspired amino acid cleansing development concept with caviar lime, oat amino acids and mandelic acid.', 'A lightweight cleanser creates a fresh, creamy lather with water and rinses clean.', '1,000 pcs起', '171 ml（对标规格，定制待确认）'),
  make('Gel Cleanser', 'gel-cleanser', 'A refreshing gel cleanser development concept with tea tree oil and betaine salicylate.', 'A clear gel spreads smoothly and develops into a light, fresh lather.', '1,000 pcs起', '150 ml（对标规格，定制待确认）'),
  make('Exfoliating Cleanser', 'exfoliating-cleanser', 'An exfoliating gel cleanser development concept combining AHA, BHA and PHA with a mild foaming base.', 'A smooth gel lathers lightly and rinses clean, with no scrub particles direction.', '1,000 pcs起', '236 / 473 ml（对标规格，定制待确认）')
];
export const makeupRemoverProducts: Product[] = makeupRemoverDetails.map(product => ({
  name: product.name.replace(/^Private Label /, ''),
  image: product.heroImage?.src,
  description: product.shortDescription ?? '',
  moq: product.quickInfo?.find(fact => fact.label === 'MOQ')?.value,
  tags: product.benefitTags
}));

// Keep the remaining catalog cards on their existing, already-published asset names.
// The uploaded detail images remain available on each product page.
cleansingProducts[0].image = image('amino-acid-cleanser-01-main');
cleansingProducts[0].moq = '100 pcs; final MOQ confirmed by project';
cleansingProducts[1].image = image('foaming-cleanser-01-main');
cleansingProducts[1].moq = '100 pcs; final MOQ confirmed by project';
cleansingProducts[2].image = image('cream-cleanser-01-main');
cleansingProducts[2].moq = '100 pcs; final MOQ confirmed by project';
cleansingProducts[3].image = image('ginseng-cream-cleanser-01-main');
cleansingProducts[3].moq = '100 pcs; final MOQ confirmed by project';
cleansingProducts[4].image = image('golden-pearl-cleanser-01-main');
cleansingProducts[4].moq = '100 pcs; final MOQ confirmed by project';
cleansingProducts[5].image = image('amino-acid-cleansing-nectar-01-main');
cleansingProducts[5].moq = '100 pcs; final MOQ confirmed by project';
cleansingProducts[6].image = image('golden-silk-cleanser-01-main');
cleansingProducts[6].moq = '100 pcs; final MOQ confirmed by project';
cleansingProducts[8].image = image('gel-cleanser-01-main');
cleansingProducts[8].moq = '100 pcs; final MOQ confirmed by project';

cleansingProducts[9].image = image('exfoliating-cleanser-01-main');
cleansingProducts[9].moq = '100 pcs; final MOQ confirmed by project';
cleansingProducts[7].image = image('lime-amino-cleanser-01-main');
cleansingProducts[7].moq = '100 pcs; final MOQ confirmed by project';
