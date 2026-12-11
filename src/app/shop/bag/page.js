import Link from "next/link";
import styles from "../Shop.module.css";
import DemoBag from "../DemoBag";

export const metadata = { title: "Your demo bag" };

export default function DemoBagPage() {
  return (
    <main className={styles.page}>
      <div className={styles.bagWrap}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/shop">The gift shop</Link><span aria-hidden="true">/</span><span>Your bag</span></nav>
        <div className={styles.bagHeading}><p className={styles.eyebrow}>Saved for a little later</p><h1 className={styles.detailTitle}>Your demo bag.</h1><p>Sample gifts, saved right here in your browser.</p></div>
        <DemoBag />
      </div>
    </main>
  );
}
