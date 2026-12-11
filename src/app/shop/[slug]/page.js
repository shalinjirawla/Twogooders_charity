import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "../Shop.module.css";
import { products, formatPrice } from "../products";
import DemoAddToBag from "../DemoAddToBag";

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  return { title: product ? product.name : "Gift details" };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  const relatedProducts = products.filter((item) => item.id !== product.id).slice(0, 3);

  return (
    <main className={styles.page}>
      <div className={styles.detailWrap}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/shop">The gift shop</Link><span aria-hidden="true">/</span><span>{product.name}</span>
        </nav>

        <section className={styles.detailGrid} aria-labelledby="product-title">
          <div className={`${styles.detailImageFrame} ${product.id === "good-day-gift-box" ? styles.photoFrame : ""}`}>
            <Image src={product.image} alt={product.imageAlt} fill priority sizes="(max-width: 800px) 94vw, 53vw" className={styles.detailImage} />
            <span className={styles.detailImageBadge}><span aria-hidden="true">✳</span> A gift that gives back</span>
          </div>

          <div className={styles.detailCopy}>
            <p className={styles.eyebrow}>{product.category}</p>
            <h1 className={styles.detailTitle} id="product-title">{product.name}</h1>
            <p className={styles.detailPrice}>{formatPrice(product.price)} <span>USD</span></p>
            <p className={styles.detailDescription}>{product.description}</p>

            <div className={styles.impactCard}>
              <span className={styles.impactIcon} aria-hidden="true">✳</span>
              <p><strong>A little gift, a little more good.</strong><br />{product.impact}</p>
            </div>

            <div className={styles.includedBlock}>
              <h2>In this little bundle</h2>
              <ul className={styles.includedList}>
                {product.includes.map((item) => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}
              </ul>
            </div>

            <DemoAddToBag product={product} />
            <p className={styles.demoItemNote}><span aria-hidden="true">ⓘ</span>{product.note} No payment or shipping is collected.</p>
            <div className={styles.trustRow}><span>✦ Thoughtful gift idea</span><span>♡ Gives good back</span></div>
          </div>
        </section>

        <section className={styles.related} aria-labelledby="related-title">
          <div className={styles.relatedHeader}>
            <div><p className={styles.eyebrow}>More good things</p><h2 className={styles.sectionTitle} id="related-title">A few more <em>favorites.</em></h2></div>
            <Link className={styles.detailsLink} href="/shop">Back to all gifts <span aria-hidden="true">→</span></Link>
          </div>
          <div className={styles.relatedGrid}>
            {relatedProducts.map((item) => (
              <Link href={`/shop/${item.slug}`} className={styles.relatedCard} key={item.id}>
                <div className={styles.relatedImageFrame}><Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 650px) 85vw, 25vw" className={styles.productImage} /></div>
                <span>{item.category}</span><strong>{item.name}</strong><span>{formatPrice(item.price)}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
