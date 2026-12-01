"use client";

import { ArrowRight, ArrowUpRight, Check, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { InquiryLink } from "@/components/inquiry-form";
import { assetUrl } from "@/lib/assets";
import { capabilities, productFilters, products, type Capability, type Product } from "@/lib/site-content";

export function CapabilityGrid() {
  const [selected, setSelected] = useState<Capability | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (selected && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [selected]);

  return (
    <>
      <div className="capability-grid">
        {capabilities.map((item, index) => (
          <article className="capability-card" key={item.id}>
            <div className="capability-image">
              <img src={assetUrl(item.image)} alt={item.alt} loading="lazy" />
              <span className="capability-index" aria-hidden="true">0{index + 1}</span>
            </div>
            <div className="capability-content">
              <p className="card-kicker">{item.category}</p>
              <h3>{item.title}</h3>
              <p className="capability-summary">{item.description}</p>
              <button className="text-link" type="button" aria-label={`Learn more about ${item.title.toLowerCase()}`} onClick={() => setSelected(item)}>
                Learn more <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
      <dialog
        className="capability-dialog"
        ref={dialog}
        aria-labelledby="capability-dialog-title"
        onClose={() => setSelected(null)}
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
      >
        {selected && (
          <div className="dialog-content">
            <button className="dialog-close" type="button" aria-label="Close details" onClick={() => dialog.current?.close()}><X size={21} aria-hidden="true" /></button>
            <p className="card-kicker">{selected.category}</p>
            <h2 id="capability-dialog-title">{selected.title}</h2>
            <p>{selected.detail}</p>
            <ul className="dialog-list">
              {selected.highlights.map((highlight) => <li key={highlight}><Check size={17} aria-hidden="true" />{highlight}</li>)}
            </ul>
            <InquiryLink className="button button-primary" topic={selected.topic} onClick={() => dialog.current?.close()}>
              Discuss your project <ArrowRight size={17} aria-hidden="true" />
            </InquiryLink>
          </div>
        )}
      </dialog>
    </>
  );
}

function PackVisual({ product }: { product: Product }) {
  return (
    <div className={`pack pack-${product.theme}`} aria-hidden="true">
      {product.rx && <span className="pack-rx">Rx</span>}
      <span className="pack-generic">{product.generic}</span>
      <span className="pack-brand">{product.brand}</span>
      <span className="pack-form">{product.form}</span>
      <span className="pack-pack">{product.pack}</span>
    </div>
  );
}

export function ProductGrid() {
  const [filter, setFilter] = useState<string>("all");
  const visible = products.filter((item) => filter === "all" || item.category.toLowerCase().replace(/\s+/g, "-") === filter);
  return (
    <>
      <div className="portfolio-filters" aria-label="Filter products by category" role="group">
        {productFilters.map((item) => (
          <button key={item.id} type="button" aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>{item.label}</button>
        ))}
      </div>
      <div className="sr-only" aria-live="polite">Showing {visible.length} {visible.length === 1 ? "product" : "products"}</div>
      <div className="product-grid">
        {visible.map((product) => (
          <article key={product.id} className="product-card">
            <PackVisual product={product} />
            <div className="product-body">
              <p className="card-kicker">{product.category}</p>
              <h3>{product.brand}</h3>
              <p className="product-generic">{product.generic}</p>
              <dl className="product-specs">
                <div><dt>Composition</dt><dd>{product.composition}</dd></div>
                <div><dt>Pack</dt><dd>{product.pack}</dd></div>
              </dl>
              <p className="product-positioning">{product.positioning}</p>
              <ul className="product-highlights">
                {product.highlights.map((highlight) => <li key={highlight}><Check size={15} aria-hidden="true" />{highlight}</li>)}
              </ul>
              <InquiryLink className="text-link" topic="Product inquiry" context={product.brand} aria-label={`Inquire about ${product.brand}`}>
                Inquire about {product.brand} <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
              </InquiryLink>
            </div>
          </article>
        ))}
      </div>
      <p className="product-disclaimer">Prescription products are to be sold against a valid prescription only. Product information shown is as per pack.</p>
    </>
  );
}
