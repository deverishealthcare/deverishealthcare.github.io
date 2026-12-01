"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  ChevronRight,
  FileSpreadsheet,
  Package,
  Pill,
  Sparkles,
  Stethoscope,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { InquiryLink } from "@/components/inquiry-form";
import {
  marketingServices,
  products,
  type Product,
  type Service,
} from "@/lib/site-content";
import { assetUrl } from "@/lib/assets";

export function ProductShowcase() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (selectedProduct && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [selectedProduct]);

  return (
    <>
      <div className="product-grid" role="region" aria-label="Initial products list">
        {products.map((item) => (
          <article className="product-card" key={item.id}>
            <div className="product-card-media">
              <img className="product-card-image" src={assetUrl(item.image)} alt={item.alt} loading="lazy" />
              <span
                className="product-badge"
                style={{ backgroundColor: `${item.accentColor}18`, color: item.accentColor, borderColor: `${item.accentColor}40` }}
              >
                {item.badge}
              </span>
            </div>

            <div className="product-card-body">
              <p className="product-category">{item.therapeuticCategory}</p>
              <h3 className="product-name">{item.name}</h3>
              <p className="product-generic">{item.generic}</p>

              <div className="product-specs">
                <div className="spec-row">
                  <span className="spec-label">Dosage Form:</span>
                  <span className="spec-value">{item.form}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-label">Packaging:</span>
                  <span className="spec-value">{item.pack}</span>
                </div>
              </div>

              <div className="product-indications">
                <span className="indications-heading">Key Indications:</span>
                <ul className="indication-tags">
                  {item.indications.map((ind) => (
                    <li key={ind}>{ind}</li>
                  ))}
                </ul>
              </div>

              <div className="product-card-actions">
                <button
                  type="button"
                  className="product-detail-btn"
                  onClick={() => setSelectedProduct(item)}
                  aria-label={`View clinical details for ${item.name}`}
                >
                  Clinical details <ChevronRight size={16} aria-hidden="true" />
                </button>
                <InquiryLink
                  className="button button-primary product-inquire-btn"
                  topic="Product inquiry"
                  context={`${item.name} (${item.form})`}
                  aria-label={`Inquire about ${item.name}`}
                >
                  Inquire now <ArrowUpRight size={15} aria-hidden="true" />
                </InquiryLink>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="product-disclaimer">Product images are illustrative and do not show Deveris packaging.</p>

      {/* Product Details Modal */}
      <dialog
        className="capability-dialog product-modal"
        ref={dialogRef}
        aria-labelledby="product-dialog-title"
        onClose={() => setSelectedProduct(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        {selectedProduct && (
          <div className="dialog-content product-modal-content">
            <button
              className="dialog-close"
              type="button"
              aria-label="Close product details"
              onClick={() => dialogRef.current?.close()}
            >
              <X size={21} aria-hidden="true" />
            </button>

            <span
              className="product-badge"
              style={{
                backgroundColor: `${selectedProduct.accentColor}18`,
                color: selectedProduct.accentColor,
                borderColor: `${selectedProduct.accentColor}40`,
                display: "inline-block",
                marginBottom: 10,
              }}
            >
              {selectedProduct.badge}
            </span>

            <p className="card-kicker">{selectedProduct.therapeuticCategory}</p>
            <h2 id="product-dialog-title" className="product-modal-name">
              {selectedProduct.name}
            </h2>
            <p className="product-modal-generic">{selectedProduct.generic}</p>

            <div className="product-modal-specs">
              <div className="modal-spec-chip">
                <Package size={16} aria-hidden="true" />
                <span>{selectedProduct.pack}</span>
              </div>
              <div className="modal-spec-chip">
                <Pill size={16} aria-hidden="true" />
                <span>{selectedProduct.form}</span>
              </div>
            </div>

            <div className="modal-section">
              <h4>Clinical Features &amp; Advantages</h4>
              <ul className="dialog-list">
                {selectedProduct.features.map((feat) => (
                  <li key={feat}>
                    <Check size={16} aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="modal-section">
              <h4>Prescription Indications</h4>
              <ul className="dialog-list">
                {selectedProduct.indications.map((ind) => (
                  <li key={ind}>
                    <Check size={16} aria-hidden="true" />
                    <span>{ind}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="modal-actions">
              <InquiryLink
                className="button button-primary"
                topic="Product inquiry"
                context={`${selectedProduct.name} - ${selectedProduct.form}`}
                onClick={() => dialogRef.current?.close()}
              >
                Inquire about {selectedProduct.name} <ArrowRight size={17} aria-hidden="true" />
              </InquiryLink>
              <InquiryLink
                className="button button-outline"
                topic="PCD franchise opportunity"
                context={`PCD Franchise for ${selectedProduct.name}`}
                onClick={() => dialogRef.current?.close()}
              >
                Franchise Rights <ArrowUpRight size={16} aria-hidden="true" />
              </InquiryLink>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

export function MarketingServicesGrid() {
  const [selected, setSelected] = useState<Service | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (selected && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [selected]);

  return (
    <>
      <div className="capability-grid">
        {marketingServices.map((item, index) => (
          <article className="capability-card" key={item.id}>
            <div className="capability-image">
              <img src={assetUrl(item.image)} alt={item.alt} loading="lazy" />
              <span className="capability-index" aria-hidden="true">
                0{index + 1}
              </span>
            </div>
            <div className="capability-content">
              <p className="card-kicker">{item.category}</p>
              <h3>{item.title}</h3>
              <p className="capability-summary">{item.description}</p>
              <button
                className="text-link"
                type="button"
                aria-label={`Learn more about ${item.title.toLowerCase()}`}
                onClick={() => setSelected(item)}
              >
                Explore opportunities <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>

      <dialog
        className="capability-dialog"
        ref={dialogRef}
        aria-labelledby="service-dialog-title"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        {selected && (
          <div className="dialog-content">
            <button
              className="dialog-close"
              type="button"
              aria-label="Close details"
              onClick={() => dialogRef.current?.close()}
            >
              <X size={21} aria-hidden="true" />
            </button>
            <p className="card-kicker">{selected.category}</p>
            <h2 id="service-dialog-title">{selected.title}</h2>
            <p>{selected.detail}</p>
            <ul className="dialog-list">
              {selected.highlights.map((highlight) => (
                <li key={highlight}>
                  <Check size={17} aria-hidden="true" />
                  {highlight}
                </li>
              ))}
            </ul>
            <InquiryLink
              className="button button-primary"
              topic={selected.topic}
              context={selected.title}
              onClick={() => dialogRef.current?.close()}
            >
              Discuss {selected.title} <ArrowRight size={17} aria-hidden="true" />
            </InquiryLink>
          </div>
        )}
      </dialog>
    </>
  );
}
