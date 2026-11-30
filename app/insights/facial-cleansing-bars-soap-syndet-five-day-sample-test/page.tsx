import type { Metadata } from 'next';
import Link from 'next/link';
import { InquiryButton } from '@/components/inquiry-provider';
import { insights } from '@/lib/insights';
import styles from './article.module.css';

const slug = 'facial-cleansing-bars-soap-syndet-five-day-sample-test';
const article = insights.find(item => item.slug === slug)!;
const path = `/insights/${slug}`;
const images = '/images/insights/facial-cleansing-bars';

export const metadata: Metadata = {
  title: 'Facial Cleansing Bars: Soap, Syndet and a Five-Day Sample Test',
  description: article.excerpt,
  alternates: { canonical: path },
  openGraph: {
    type: 'article', siteName: 'CareNova Lab', url: path,
    title: article.title, description: article.excerpt,
    images: [{ url: article.image, width: 1600, height: 1200, alt: 'Four rectangular cleansing bars stacked on cream stone' }]
  }
};

const formulas = [
  {
    name: 'Traditional soap bar',
    base: 'Fatty acid salts, such as sodium palmate or sodium cocoate.',
    strengths: 'A distinctly clean, degreased feel. Standard soap bases can be relatively economical.',
    limits: 'Usually alkaline. People with dry cheeks may notice tightness after rinsing. In hard water, soap can form deposits that affect lather and rinsing.'
  },
  {
    name: 'Syndet bar',
    base: 'Cleansing surfactants other than traditional soap make up the main washing system.',
    strengths: 'More flexibility in lather, pH and after-feel. A mildly acidic formula is possible, and lather is generally more consistent in hard water.',
    limits: 'Raw materials can cost more. Hardness takes work too. Some bars soften between uses, stick to the dish or wear down quickly.'
  },
  {
    name: 'Combination bar',
    base: 'Soap blended with other cleansing surfactants.',
    strengths: 'Can keep the brisk rinse of a traditional soap while improving lather and rinsing in hard water.',
    limits: 'The blend ratio matters. A soap-rich formula can still be alkaline, and two bars described as combination bars can feel quite different.'
  }
];

export default function Page() {
  return (
    <article className={styles.article}>
      <nav className={styles.meta} aria-label="Article navigation">
        <Link href="/insights">Insights</Link><span aria-hidden="true">/</span>
        <Link href={`/insights/${article.categorySlug}`}>{article.category}</Link>
      </nav>
      <header className={styles.hero}>
        <div>
          <p className={styles.byline}><time dateTime="2026-11-30">{article.published}</time> · {article.readTime}</p>
          <h1>{article.title}</h1>
          <p className={styles.lead}>Two bars can look much the same on the shelf. At the sink, one leaves your cheeks feeling tight. The other feels comfortable but sticks to the dish the next morning. How can a skincare brand spot those differences before placing an order?</p>
          <a className={styles.jumpLink} href="#consult-our-team">Ask us about cleansing bar samples</a>
        </div>
        <img src={article.image} alt="Four unwrapped rectangular cleansing bars in ivory, beige and charcoal tones" width={1600} height={1200} fetchPriority="high" />
      </header>

      <div className={styles.copy}>
        <section>
          <h2>Three types of facial cleansing bar</h2>
          <p>Start by asking the manufacturer which ingredients do the cleansing. That tells you more about the likely wash experience than the shape, colour or name on the carton.</p>
          <table className={styles.compare} aria-label="Cleansing bar formulas, advantages and limitations">
            <thead><tr><th scope="col">Cleansing system</th><th scope="col">Advantages</th><th scope="col">Trade-offs</th></tr></thead>
            <tbody>{formulas.map(formula => (
              <tr key={formula.name}>
                <th scope="row">{formula.name}<small>{formula.base}</small></th>
                <td><span className={styles.mobileLabel} aria-hidden="true">Advantages</span>{formula.strengths}</td>
                <td><span className={styles.mobileLabel} aria-hidden="true">Trade-offs</span>{formula.limits}</td>
              </tr>
            ))}</tbody>
          </table>
        </section>

        <section>
          <h2>What do “amino acid,” “cold process” and “glycerin” tell you?</h2>
          <p><strong>Amino acid cleansing bars.</strong> Names such as sodium cocoyl glutamate and sodium cocoyl glycinate identify amino acid–based surfactants. They can be used to design a mild cleanser. Ask whether they are the main cleansers or part of a blend. The other surfactants and the finished formula’s pH also influence how the bar feels.</p>
          <p><strong>Cold-process soap.</strong> This describes how the soap is made. Oils react with an alkali, and the bars are generally left to cure for several weeks. The method allows for different oil blends and hand-poured patterns. Factor curing into your lead time and assess a fully cured sample.</p>
          <p><strong>Transparent glycerin bars.</strong> A translucent finish lets light through the edges and makes coloured layers visible. Some formulas develop tiny surface droplets in humid conditions. Check how the bar looks when the wrapper comes off and how it feels after washing. A clear bar that contains glycerin can still be soap-based and alkaline.</p>
          <figure>
            <img src={images + '/02-translucent-round-soap.webp'} width={1600} height={1200} loading="lazy" alt="Three translucent round bars on a shallow ivory plate, lit from the side" />
            <figcaption>Translucency is easy to see at the edge of a bar. To judge the wash, try the sample on skin.</figcaption>
          </figure>
        </section>

        <section>
          <h2>Keep the first samples at the sink for five days</h2>
          <p>A fresh bar usually looks its best on the day you unwrap it. Give each candidate its own identical soap dish. Keep the water temperature, number of washes and drainage conditions as similar as you can.</p>
          <figure>
            <img src={images + '/03-cleansing-bar-lather.webp'} width={1600} height={1200} loading="lazy" alt="Wet hands working an ivory bar into a fine lather" />
            <figcaption>On the first wash, notice how readily the foam forms and how easily it spreads.</figcaption>
          </figure>
          <table className={styles.trial} aria-label="Five-day cleansing bar sample checklist">
            <thead><tr><th scope="col">When</th><th scope="col">What to look for</th></tr></thead>
            <tbody>
              <tr><th scope="row">First lather</th><td>How many passes between wet hands does it take to lather? Does the foam spread evenly over the face? Does it rinse away from the sides of the nose and the hairline?</td></tr>
              <tr><th scope="row">A few minutes after drying</th><td>Record how the forehead, nose and cheeks feel separately. Do the cheeks feel tight? Is there a noticeable film after rinsing?</td></tr>
              <tr><th scope="row">The next morning</th><td>Lift the bar. Has the underside softened or stuck to the dish? Is it easy to grip with wet hands?</td></tr>
              <tr><th scope="row">After five days of use</th><td>Check for cracked edges, an uneven surface or a difference in wear. Ask each tester which bar they would keep at their sink, and why.</td></tr>
            </tbody>
          </table>
          <p>One tester might choose the bar that lathers quickest. Another might choose the one that feels most comfortable on their cheeks. Keep their reasons alongside their votes. Those comments tell the lab what to adjust in the next sample.</p>
          <figure>
            <img src={images + '/04-soap-draining-dish.webp'} width={1600} height={1200} loading="lazy" alt="An ivory rectangular soap bar resting on a slatted wooden draining dish" />
            <figcaption>Use matching dishes so both bars have the same opportunity to dry between washes.</figcaption>
          </figure>
        </section>

        <section>
          <h2>Three suggestions for your first launch</h2>
          <ol className={styles.tips}>
            <li><strong>Describe one experience your customer cares about.</strong> “My customers like a clean rinse around the nose, but their cheeks often feel tight” gives the lab a clearer brief than “gentle and refreshing.”</li>
            <li><strong>Compare formulas in a similar size and shape.</strong> Keep bar weight, shape and scent close in the first round. Once you have chosen the wash experience, compare moulds and packaging with that formula.</li>
            <li><strong>Try the bar where it will actually be used.</strong> For a hard-water market, wash with local tap water. For a travel bar, use it in the morning, pack it in its case, then open it that evening. Check for trapped water, sticking and how easily the bar lifts out.</li>
          </ol>
        </section>

        <section id="consult-our-team" className={styles.consultation} aria-labelledby="consultation-title">
          <h2 id="consultation-title">Discuss your cleansing bar project</h2>
          <p>Tell us where you plan to sell your bar and how you want skin to feel after rinsing. Our team can help you choose which formulas to sample first.</p>
          <div className={styles.consultationActions}>
            <InquiryButton
              className="button button-gold"
              context={{
                source: `Insight: ${article.title}`,
                product: 'Private label facial cleansing bar',
                message: 'I would like to discuss facial cleansing bar formulas and samples with CareNova Lab.'
              }}
            >Consult Our Team</InquiryButton>
            <Link className={styles.consultationLink} href="/start-your-project">Send a project brief</Link>
          </div>
        </section>
        <aside className={styles.references} aria-label="Further reading">
          <p>Further reading</p>
          <ul>
            <li><a href="https://doi.org/10.3390/molecules27062010">Skin Cleansing without or with Compromise: Soaps and Syndets</a></li>
            <li><a href="https://doi.org/10.1111/ics.12721">Role of pH in skin cleansing</a></li>
            <li><a href="https://doi.org/10.3139/113.110641">Amino-Acid Surfactants in Personal Cleansing</a></li>
          </ul>
        </aside>
      </div>
    </article>
  );
}
