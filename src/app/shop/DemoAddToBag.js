"use client";

import { useState } from "react";
import styles from "./Shop.module.css";

function readBag() {
  try {
    const value = JSON.parse(window.localStorage.getItem("two-gooders-demo-bag") || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export default function DemoAddToBag({ product }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  function addToBag() {
    const bag = readBag();
    const existing = bag.find((item) => item.productId === product.id);
    const next = existing
      ? bag.map((item) => item.productId === product.id ? { ...item, quantity: item.quantity + quantity } : item)
      : [...bag, { productId: product.id, quantity }];

    window.localStorage.setItem("two-gooders-demo-bag", JSON.stringify(next));
    window.dispatchEvent(new Event("demo-cart-updated"));
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  return (
    <div className={styles.buyActions}>
      <div className={styles.quantityPicker} aria-label="Choose quantity">
        <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity">−</button>
        <span aria-live="polite">{quantity}</span>
        <button type="button" onClick={() => setQuantity((value) => Math.min(10, value + 1))} aria-label="Increase quantity">+</button>
      </div>
      <button type="button" className={styles.addButton} onClick={addToBag}>
        <span>{added ? "Added to your demo bag" : "Add to demo bag"}</span>
        <span aria-hidden="true">{added ? "✓" : "＋"}</span>
      </button>
    </div>
  );
}
