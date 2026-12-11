"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Shop.module.css";
import { products, formatPrice } from "./products";

const STORAGE_KEY = "two-gooders-demo-bag";

function readBag() {
  try {
    const value = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export default function DemoBag() {
  const [bag, setBag] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setBag(readBag());
    setReady(true);
  }, []);

  const items = useMemo(() => bag.map((entry) => ({
    ...entry,
    product: products.find((product) => product.id === entry.productId),
  })).filter((entry) => entry.product), [bag]);
  const subtotal = items.reduce((total, entry) => total + entry.product.price * entry.quantity, 0);

  function saveBag(next) {
    setBag(next);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event("demo-cart-updated"));
  }

  function setQuantity(productId, quantity) {
    if (quantity < 1) {
      saveBag(bag.filter((item) => item.productId !== productId));
      return;
    }
    saveBag(bag.map((item) => item.productId === productId ? { ...item, quantity: Math.min(10, quantity) } : item));
  }

  if (!ready) return <div className={styles.bagLoading} aria-live="polite">Opening your demo bag…</div>;

  if (items.length === 0) {
    return (
      <div className={styles.emptyBag}>
        <span className={styles.emptyBagIcon} aria-hidden="true">♡</span>
        <p className={styles.eyebrow}>Nothing in here yet</p>
        <h2>Your bag is waiting<br /><em>for something good.</em></h2>
        <p>Browse our demo gifts and add a favorite to see it show up here.</p>
        <Link href="/shop" className={styles.primaryButton}>Explore the gift shop <span aria-hidden="true">→</span></Link>
      </div>
    );
  }

  return (
    <div className={styles.bagLayout}>
      <div className={styles.bagItems}>
        {items.map(({ product, quantity }) => (
          <article className={styles.bagItem} key={product.id}>
            <Link className={styles.bagImageFrame} href={`/shop/${product.slug}`}><Image src={product.image} alt={product.imageAlt} fill sizes="120px" className={styles.productImage} /></Link>
            <div className={styles.bagItemInfo}>
              <span>{product.category}</span><h2><Link href={`/shop/${product.slug}`}>{product.name}</Link></h2>
              <p>{formatPrice(product.price)}</p>
              <div className={styles.bagQuantity}>
                <button type="button" aria-label={`Remove one ${product.name}`} onClick={() => setQuantity(product.id, quantity - 1)}>−</button><span>{quantity}</span><button type="button" aria-label={`Add one ${product.name}`} onClick={() => setQuantity(product.id, quantity + 1)}>+</button>
                <button type="button" className={styles.removeButton} onClick={() => setQuantity(product.id, 0)}>Remove</button>
              </div>
            </div>
            <strong className={styles.linePrice}>{formatPrice(product.price * quantity)}</strong>
          </article>
        ))}
      </div>
      <aside className={styles.orderSummary}>
        <p className={styles.eyebrow}>Your good things</p>
        <h2>Demo summary</h2>
        <div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
        <div><span>Shipping</span><strong>—</strong></div>
        <p className={styles.summaryNote}>This demo bag is saved in this browser. It does not place orders or collect payment.</p>
        <Link href="/shop" className={styles.primaryButton}>Keep browsing <span aria-hidden="true">→</span></Link>
      </aside>
    </div>
  );
}
