import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { InquiryButton } from '@/components/inquiry-provider';
import { insights } from '@/lib/insights';
import styles from './article.module.css';

const slug = 'innovative-serum-textures-private-label-skincare';
const article = insights.find(item => item.slug === slug)!;
const path = '/insights/' + slug;
const images = '/images/insights/serum-texture-innovation';

export const metadata: Metadata = {
  title: 'Innovative Serum Textures for Private Label Skincare | CareNova Lab',
  description: article.excerpt,
  alternates: { canonical: path },
  openGraph: {
    type: 'article', siteName: 'CareNova Lab', url: path,
    title: article.title, description: article.excerpt,
    images: [{ url: article.image, width: 1254, height: 1254, alt: 'Four pastel-colored serum pump bottles on a white background' }]
  }
};

const concepts = [
  {
    title: '01. Pearl-bead brightening serum',
    image: 'pearl-bead-serum.png',
    alt: 'Transparent serum with suspended pearlescent beads in a gold-collar glass dropper bottle',
    caption: 'Visible pearl-like beads suspended in a transparent serum base.',
    paragraphs: [
      'A clear serum with suspended pearls offers an immediately recognizable appearance. It creates a visual signature that can be carried through packaging, product photography and short-form video. A pleasant application experience, rather than the beads alone, should determine whether customers keep using the product.',
      'For a brightening and soothing direction, the reference concept combines 5% niacinamide, 47% Centella asiatica hydrosol and a vitamin C derivative. These are benchmark formulation ideas rather than a confirmed CareNova Lab production formula. The lab should evaluate the active concentrations, pH, bead composition, suspension stability and whether the particles disperse smoothly on application.',
      'This format may suit radiance-focused skincare collections, daily tone-evening serums and brands looking for a visually distinctive hero product.'
    ]
  },
  {
    title: '02. Red ginseng PDRN-inspired recovery ampoule',
    image: 'pink-pdrn-serum.png',
    alt: 'Pink translucent dropper serum with suspended droplets and pink glass spheres',
    caption: 'A translucent pink ampoule creates a distinct visual identity for a soothing-care concept.',
    paragraphs: [
      'PDRN-related concepts give brands another starting point for an ampoule focused on hydration, comfort and healthy-looking radiance. A delicate pink serum can reinforce the botanical story of a red ginseng-inspired product without relying on exaggerated claims about skin regeneration.',
      'The reference concept specifies 2% red ginseng PDRN raw-material solution and 2% niacinamide, with collagen also featured on the packaging. A 2% raw-material solution is not necessarily 2% pure PDRN. Before sampling, verify the ingredient name, origin, active content and supplier specifications, then establish which cosmetic claims the finished product can support.',
      'Brands can explore lightweight daily ampoules or richer moisturizing essences depending on the target skin feel. A vegan positioning requires documented confirmation of the origin of every relevant raw material, including collagen and any DNA-derived material.'
    ]
  },
  {
    title: '03. Bi-phase clarifying oil serum',
    image: 'gold-biphase-oil-serum.png',
    alt: 'Glass dropper bottle containing a golden upper oil layer and a clear lower liquid layer',
    caption: 'A golden oil phase and a clear aqueous phase provide visible separation before mixing.',
    paragraphs: [
      'Oil and water do not normally remain mixed without a suitable formulation system. A deliberately separated bi-phase serum turns that property into a recognizable product format. Shaking before use can temporarily disperse the two phases, creating an interactive application ritual.',
      'For a clarifying direction, the reference combines AHA, BHA and PHA with tea tree oil, Centella asiatica and bisabolol. The goal is to balance surface exfoliation and a smoother-looking complexion with a comfortable after-feel. Acid type, concentration, pH, oil-phase ratio and intended frequency of use all need to be assessed together.',
      'The practical development challenge is not just achieving an attractive separation line. The formula must remix consistently, deliver a reproducible dose and return to its intended appearance. Review tolerability and target-market ingredient restrictions before making acne-related or exfoliation claims.'
    ]
  },
  {
    title: '04. Dual-layer peptide cream serum',
    image: 'purple-dual-phase-serum.png',
    alt: 'Purple and clear dual-phase serum in a silver-collar dropper bottle with a band of small bubbles',
    caption: 'A purple dual-phase prototype illustration demonstrates the visual potential of layered formulations; a cream-serum variant would require a separate opaque cream phase.',
    paragraphs: [
      'The dual-layer cream serum concept explores the combination of a lighter serum phase with a more nourishing cream phase. Rather than asking customers to buy two products, a brand can investigate whether both sensory experiences can be delivered through one format.',
      'The reference highlights six peptides, soluble collagen and Lactobacillus ferment. These ingredients offer a development direction for moisturization, smoother-looking fine lines and a firmer-looking skin finish. Their presence alone does not establish an anti-wrinkle or lifting result.',
      'A cream-serum system is technically different from a simple water-oil separation. Test phase compatibility, viscosity, dispensing ratio and stability through temperature changes. The final package must deliver the intended mixture reliably without clogging or leaving one phase behind.'
    ]
  }
];

export default function Page() {
  return (
    <article className={styles.article}>
      <nav className={styles.meta} aria-label="Article navigation">
        <Link href="/insights">Insights</Link><span aria-hidden="true">/</span>
        <Link href={'/insights/' + article.categorySlug}>{article.category}</Link>
      </nav>
      <header className={styles.hero}>
        <div>
          <p className={styles.byline}><time dateTime="2026-12-07">{article.published}</time> · {article.readTime}</p>
          <h1>{article.title}</h1>
          <p className={styles.lead}>When multiple beauty brands use similar active ingredients, how can a facial serum stand out? Texture, visible formulation structure and the application experience offer additional ways to create a product consumers can recognize and remember.</p>
          <a className={styles.jumpLink} href="#consult-our-team">Discuss your custom serum project</a>
        </div>
        <Image src={article.image} alt="Four pastel-colored serum pump bottles on a white background" width={1254} height={1254} sizes="(max-width: 700px) 100vw, 540px" priority />
      </header>

      <div className={styles.copy}>
        <section>
          <h2>Why texture matters in serum development</h2>
          <p>Niacinamide, peptides, vitamin C derivatives and botanical extracts are familiar starting points for skincare development. Choosing a recognizable active can make a product easier to explain, but it is only one part of a competitive formula brief.</p>
          <p>Texture creates another opportunity. A suspended pearl, a clearly separated oil and water phase or a cream-and-serum combination can give customers a visible reason to explore the product. These formats also create useful demonstration opportunities for e-commerce and social media.</p>
          <p>Visual novelty should support the product's intended benefit and daily use. An attractive formula that feels sticky, separates incorrectly or cannot be dispensed consistently is unlikely to deliver a satisfactory customer experience.</p>
        </section>
        {concepts.map(concept => (
          <section key={concept.image}>
            <h2>{concept.title}</h2>
            <div className={styles.concept}>
              <figure>
                <Image src={images + '/' + concept.image} alt={concept.alt} width={1254} height={1254} sizes="(max-width: 700px) 100vw, 360px" />
                <figcaption>{concept.caption}</figcaption>
              </figure>
              <div>{concept.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
            </div>
          </section>
        ))}
        <section>
          <h2>How to turn a texture concept into a private label product</h2>
          <p>Start with the target consumer, the skin concern and the desired finish. Then choose the visual texture and ingredient platform that make sense for that brief, rather than adding fashionable ingredients without a clear purpose.</p>
          <figure className={styles.labFigure}>
            <Image src={images + '/serum-formulation-lab.png'} alt="Cosmetic formulation glassware, colored serum samples and ingredient powders on white" width={1254} height={1254} sizes="(max-width: 700px) 100vw, 620px" />
            <figcaption>Formulation concept imagery: color, texture and raw-material selection should be developed together.</figcaption>
          </figure>
          <ol className={styles.tips}>
            <li><strong>Define the brief.</strong> Identify your market, target price, customer needs, priority ingredients and desired appearance.</li>
            <li><strong>Compare lab samples.</strong> Evaluate spreadability, absorption, tackiness, residue, particle feel and the appearance before and after application.</li>
            <li><strong>Evaluate stability and safety.</strong> Check phase separation or bead suspension, color changes, pH, microbial quality and preservative effectiveness as appropriate.</li>
            <li><strong>Match formula and packaging.</strong> Test droppers, pumps, seals and compatibility with the final formula. A standard package may be suitable, but unusual textures can require a different dispensing system.</li>
            <li><strong>Confirm the commercial plan.</strong> Review minimum order quantities, sampling revisions, cost, labeling and finished-product evidence for your target market before production.</li>
          </ol>
        </section>
        <section>
          <h2>Build a collection, not just another serum</h2>
          <p>A coordinated range can give each product a distinct role: radiance, soothing care, clarifying care or firming and hydration. Consistent packaging with differentiated colors and textures helps communicate those roles without making every formula look the same.</p>
          <p>For a new brand, it may be more practical to develop one hero serum first, validate the customer response and expand into complementary products later. A successful range needs a clear reason for each SKU to exist.</p>
          <p>CareNova Lab helps beauty brands explore private label serum formulations, custom textures, packaging selection and OEM/ODM project execution. The four directions above are development concepts, and the images are illustrative product renderings, not photographs of finished production batches.</p>
        </section>
        <section id="consult-our-team" className={styles.consultation} aria-labelledby="consultation-title">
          <h2 id="consultation-title">Create your own innovative serum</h2>
          <p>Share your target market, preferred texture, ingredient direction and initial order quantity. We can discuss formulation options, free sampling availability, packaging customization and the next steps for your project.</p>
          <div className={styles.consultationActions}>
            <InquiryButton className="button button-gold" context={{
              source: 'Insight: ' + article.title,
              product: 'Custom innovative facial serum',
              message: 'I would like to discuss custom serum textures, ingredients, packaging and samples with CareNova Lab.'
            }}>Consult Our Team</InquiryButton>
            <Link className={styles.consultationLink} href="/start-your-project">Send a project brief</Link>
          </div>
        </section>
        <aside className={styles.references} aria-label="Related insights">
          <p>Related insights</p>
          <ul>
            <li><Link href="/insights/active-skincare-formula-brief">How to Build a Clear Brief for an Active Skincare Formula</Link></li>
            <li><Link href="/insights/choose-product-development-model">Private Label, Semi-Custom or Full Custom</Link></li>
            <li><Link href="/insights/stock-packaging-vs-custom-molds">Stock Packaging vs Custom Molds</Link></li>
          </ul>
        </aside>
      </div>
    </article>
  );
}
