import type { Metadata } from 'next';
import Link from 'next/link';
import { InquiryButton } from '@/components/inquiry-provider';
import { insights } from '@/lib/insights';
import styles from './article.module.css';

const slug = 'private-label-body-mist-cost-saudi-arabia';
const article = insights.find(item => item.slug === slug)!;
const path = `/insights/${slug}`;
const images = '/images/insights/saudi-body-mist';
const cover = `${images}/amber-body-mist.webp`;

export const metadata: Metadata = {
  title: 'Private Label Body Mist Costs in Saudi Arabia',
  description: article.excerpt,
  alternates: { canonical: path },
  openGraph: {
    type: 'article', title: article.title, description: article.excerpt, url: path,
    siteName: 'CareNova Lab', images: [{ url: cover, width: 1920, height: 711, alt: 'Amber fine-mist bottle on a wooden tray' }]
  }
};

export default function Page() {
  return (
    <article className={styles.article}>
      <header>
        <div className={styles.meta}>
          <Link href="/insights">Insights</Link><span aria-hidden="true">/</span>
          <Link href={`/insights/${article.categorySlug}`}>{article.category}</Link>
          <span aria-hidden="true">·</span><time dateTime="2026-11-30">{article.published}</time>
        </div>
        <div className={styles.hero}>
          <img src={cover} alt="Unlabelled amber body mist bottle with a fine-mist pump on a wooden tray" width={1920} height={711} fetchPriority="high" />
          <h1>{article.title}</h1>
        </div>
      </header>
      <div className={styles.copy}>
        <p className={styles.lead}>A Saudi brand we worked with had a particular moment in mind. After a shower, customers could mist their skin, get dressed and go. The scent should linger softly, the finish should feel smooth, and their skin should still feel comfortable a few hours later.</p>
        <p>The brand wanted to try a small run first. How much would it take to get those first bottles ready for the Saudi market?</p>
        <section>
          <h2>What should you budget for the first 500 bottles?</h2>
          <p>For a single scent in a stock 200 mL fine-mist bottle with an individual carton, a rough starting budget is <strong>a few thousand Chinese yuan (RMB)</strong> for 500 finished bottles and the local product notification service. International shipping, Saudi import taxes and delivery to your warehouse are additional costs. Ask for air and sea freight quotes once you know the packed dimensions and delivery address.</p>
          <p>Packaging can change the size of your first order. A continuous sprayer, a custom bottle colour or a special print finish may require you to buy more bottles than you plan to fill. For a trial run, choose a stock bottle that feels good in the hand and gives an even mist. That leaves room in the budget to refine the fragrance and the way the formula feels on skin.</p>
        </section>
        <section>
          <h2>How do you get from an idea to a finished mist?</h2>
          <p>Start with the bottle size, the scents you have in mind and the finish you want. Because hydration mattered to our customer, we suggested trying the samples after a shower. How soon could they get dressed? How did their skin feel later that afternoon? Their answers helped us adjust the next sample.</p>
          <figure className={styles.figure}>
            <img src={`${images}/skin-sampling.webp`} width={1200} height={800} loading="lazy" alt="A glass pipette placing a sample on the back of a hand beside a small glass vial" />
            <figcaption>Sampling a formula on skin during fragrance development.</figcaption>
          </figure>
          <p>You can review bottle options while you test the samples. Once you are happy with the scent, skin feel and spray, we confirm the packaging, label and order quantity with you. The factory then schedules production, checks the finished bottles and prepares them for shipment.</p>
        </section>
        <section>
          <h2>Who handles cosmetic notification in Saudi Arabia?</h2>
          <p>Before commercial import, your qualified Saudi importer or local notifying entity submits the cosmetic product notification to the Saudi Food and Drug Authority (SFDA) through its GHAD system. We provide the formula details, manufacturer information and label artwork they need. Have your local partner review the Arabic label before printing so any changes can still be made on screen.</p>
          <p className={styles.source}><a href="https://sfda.gov.sa/en/node/307">Official SFDA cosmetic product notification guidance</a></p>
        </section>
        <footer className={styles.contact}>
          <p>Tell us your preferred bottle size, the number of scents and how many bottles you want to start with. If all you have so far is a photo of a bottle you like, send that along. We can use it to work out which formula and packaging options fit your first order.</p>
          <InquiryButton className="button button-gold" context={{ source: `Insight: ${article.title}`, solution: 'Private label body mist for Saudi Arabia' }}>Discuss your body mist project</InquiryButton>
        </footer>
      </div>
    </article>
  );
}
