import Image from "next/image";
import Link from "next/link";
import styles from "./Shop.module.css";
import { products, formatPrice } from "./products";

export const metadata = {
  title: "The Gift Shop",
  description: "Thoughtful demo gifts made to do a little more good.",
};

export default function ShopPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero} aria-labelledby="shop-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}><span className={styles.eyebrowDot} /> The Two Gooders gift shop</p>
          <h1 className={styles.heroTitle} id="shop-title">Good things,<br /><em>wrapped up.</em></h1>
          <p className={styles.heroLead}>Thoughtful little finds for the people you love — with a little more good tucked into every gift.</p>
          <div className={styles.heroActions}>
            <a className={styles.primaryButton} href="#gifts">Find a good gift <span aria-hidden="true">↓</span></a>
            <span className={styles.heroNote}><span aria-hidden="true">✦</span> 6 feel-good favorites</span>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <Image src="/images/demo-shop/good-day-gift-box.webp" alt="A kraft-wrapped gift tied with twine beside a vase of flowers" fill priority sizes="(max-width: 850px) 100vw, 52vw" className={styles.heroImage} />
          <div className={styles.heroStamp} aria-label="A gift that gives back"><span>GIVE</span><span className={styles.stampStar}>✳</span><span>GOOD</span></div>
          <div className={styles.heroCaption}><span className={styles.captionIcon}>✦</span><span>Made to make someone’s day</span></div>
        </div>
        <span className={styles.heroOrb} aria-hidden="true" />
      </section>

      <div className={styles.promiseStrip}>
        <div><span aria-hidden="true">✳</span> Thoughtful by nature</div>
        <span className={styles.promiseDivider} aria-hidden="true" />
        <div><span aria-hidden="true">♡</span> A portion gives back</div>
        <span className={styles.promiseDivider} aria-hidden="true" />
        <div><span aria-hidden="true">✦</span> Always gift-ready</div>
      </div>

      <section className={styles.catalog} id="gifts" aria-labelledby="catalog-title">
        <div className={styles.catalogHeader}>
          <div>
            <p className={styles.eyebrow}>Little things, more good</p>
            <h2 className={styles.sectionTitle} id="catalog-title">A good gift for <em>any day.</em></h2>
          </div>
          <p className={styles.catalogIntro}>Browse our small collection of demo favorites, made for giving — and doing good.</p>
        </div>

        <div className={styles.productGrid}>
          {products.map((product, index) => (
            <article className={styles.productCard} key={product.id}>
              <Link className={styles.productImageLink} href={`/shop/${product.slug}`} aria-label={`View ${product.name}`}>
                <div className={`${styles.productImageFrame} ${index === 0 ? styles.photoFrame : ""}`}>
                  <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 650px) 92vw, (max-width: 1000px) 45vw, 31vw" className={styles.productImage} />
                  <span className={styles.productBadge}>{product.badge}</span>
                  <span className={styles.imageArrow} aria-hidden="true">↗</span>
                </div>
              </Link>
              <div className={styles.productMeta}>
                <div>
                  <p className={styles.productCategory}>{product.category}</p>
                  <h3 className={styles.productName}><Link href={`/shop/${product.slug}`}>{product.name}</Link></h3>
                  <p className={styles.productCopy}>{product.cardCopy}</p>
                </div>
                <p className={styles.productPrice}>{formatPrice(product.price)}</p>
              </div>
              <Link className={styles.detailsLink} href={`/shop/${product.slug}`}>See the good details <span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>

        <aside className={styles.demoNote}>
          <span className={styles.demoNoteMark} aria-hidden="true">✳</span>
          <p><strong>Just exploring?</strong> This is a demo storefront. These sample products and prices are for preview only, and no real orders are taken.</p>
          <Link href="/about">Get to know us <span aria-hidden="true">→</span></Link>
        </aside>
      </section>

      <section className={styles.closingBand}>
        <p className={styles.eyebrowLight}>Good can travel a long way</p>
        <h2>Give something lovely.<br /><em>Send a little good along.</em></h2>
        <Link href="/fundraising-program" className={styles.lightButton}>How giving back works <span aria-hidden="true">→</span></Link>
        <span className={styles.closingFlower} aria-hidden="true">✳</span>
      </section>
    </main>
  );
}
