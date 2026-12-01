import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  Building2,
  CheckCircle2,
  Handshake,
  HeartPulse,
  Layers,
  MapPin,
  Minus,
  Pill,
  Plus,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import type { ReactNode } from "react";
import { Brand } from "@/components/brand";
import { BusinessContacts, CompanyProfile } from "@/components/company-details";
import { InquiryForm, InquiryLink } from "@/components/inquiry-form";
import { MarketingServicesGrid, ProductShowcase } from "@/components/offerings";
import { SiteHeader } from "@/components/site-header";
import { assetUrl } from "@/lib/assets";
import { company } from "@/lib/company";
import { products, questions } from "@/lib/site-content";

const commitments = [
  {
    title: "Pharmaceutical Marketing Firm",
    detail: "Ethical promotion & brand building",
    icon: TrendingUp,
  },
  {
    title: "Focused Initial Portfolio",
    detail: "Gynaecology & Gastroenterology specialties",
    icon: Pill,
  },
  {
    title: "PCD & Distribution Rights",
    detail: "Monopoly-based territory partnerships",
    icon: Handshake,
  },
];

const marketingPillars = [
  {
    title: "WHO-GMP Certified Manufacturing Partners",
    detail:
      "All our marketed formulations are manufactured at licensed, state-of-the-art WHO-GMP compliant pharmaceutical facilities adhering to stringent quality standards.",
    icon: Award,
  },
  {
    title: "Specialized Field Inputs & Detailing",
    detail:
      "We equip medical representatives and franchise distributors with high-quality visual aids, scientific product literature, and ethical promotion materials.",
    icon: Layers,
  },
  {
    title: "Transparent & Direct Partner Support",
    detail:
      "Fast response, realistic minimum order quantities, clear net rates, and responsive order dispatch from Dewas, Madhya Pradesh.",
    icon: CheckCircle2,
  },
];

function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`eyebrow ${className}`.trim()}>
      <span aria-hidden="true" />
      {children}
    </p>
  );
}

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        {/* Hero Section */}
        <section className="hero" id="home" aria-labelledby="hero-title" data-nav-section>
          <div className="hero-image" aria-hidden="true">
            <img src={assetUrl("/images/hero-research.jpg")} alt="" fetchPriority="high" />
          </div>
          <div className="hero-orbit" aria-hidden="true" />
          <div className="shell hero-inner">
            <div className="hero-firm-tag">
              <span className="hero-firm-dot" aria-hidden="true" />
              <span>Pharmaceutical Marketing &amp; Distribution Firm</span>
            </div>
            <h1 id="hero-title">
              Better science.<br />
              <span>Healthier lives.</span>
            </h1>
            <p className="hero-description">
              <strong>{company.name}</strong> is a dedicated pharmaceutical marketing company headquartered in Dewas,
              commercializing high-impact branded formulations across Gynaecology, Gastroenterology, and Probiotics.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#products">
                View our products <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
              </a>
              <a className="button button-outline" href="#contact">
                Franchise inquiry <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>

            {/* Quick product ticker badge */}
            <div className="hero-product-pills" aria-label="Initial branded products">
              <span className="pills-label">Initial Portfolio:</span>
              <a href="#product-qvamycin" className="hero-pill-link">
                Qvamycin Softgel
              </a>
              <span className="pill-dot">•</span>
              <a href="#product-enzoflora" className="hero-pill-link">
                Enzoflora Spores
              </a>
              <span className="pill-dot">•</span>
              <a href="#product-flowlact" className="hero-pill-link">
                Flowlact Syrup
              </a>
            </div>
          </div>

          <div className="shell hero-overlay">
            <div className="hero-badge">
              <span className="hero-badge-icon">
                <MapPin size={21} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span>
                <strong>Dewas, Madhya Pradesh</strong>
                <small>Pharmaceutical Marketing &amp; PCD Franchise</small>
              </span>
            </div>
          </div>
        </section>

        {/* Commitment Band */}
        <div className="proof-band" aria-label={`At a glance: ${company.name}`}>
          <ul className="shell proof-list">
            {commitments.map(({ title, detail, icon: Icon }) => (
              <li className="proof-item" key={title}>
                <span className="icon-tile">
                  <Icon size={23} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span>
                  <strong>{title}</strong>
                  <small>{detail}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Initial Products Section */}
        <section className="section products-section" id="products" aria-labelledby="products-title" data-nav-section>
          <div className="shell">
            <div className="section-head section-head-split">
              <div>
                <Eyebrow>Initial Branded Formulations</Eyebrow>
                <h2 id="products-title">Our specialized products.</h2>
              </div>
              <p>
                Engineered for high patient compliance and strong doctor acceptance in women&apos;s healthcare and
                gastrointestinal therapies.
              </p>
            </div>
            <ProductShowcase />
          </div>
        </section>

        {/* About Company / Firm Profile Section */}
        <section className="section about-section" id="about" aria-labelledby="about-title" data-nav-section>
          <div className="shell about-grid">
            <div className="about-visual">
              <div className="about-photo" aria-hidden="true">
                <img src={assetUrl("/images/about-lab.jpg")} alt="" loading="lazy" />
              </div>
              <div className="about-note">
                <span className="icon-tile">
                  <HeartPulse size={22} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span>
                  <strong>Pure Marketing Focus</strong>
                  <small>Ethical Brand Building &amp; PCD Growth</small>
                </span>
              </div>
            </div>
            <div className="about-copy">
              <Eyebrow>About the Firm</Eyebrow>
              <h2 id="about-title">
                Ethical marketing with<br className="about-break" />{" "}
                <span className="purple-text">clinical precision.</span>
              </h2>
              <p>
                <strong>{company.legalName}</strong> is a dedicated pharmaceutical marketing firm registered in Dewas,
                Madhya Pradesh. Rather than in-house manufacturing, we focus on what creates lasting healthcare value:
                <strong> rigorous formulation selection, doctor-level ethical detailing, and robust distribution networks</strong>.
              </p>
              <p>
                Our branded medicines (including <em>Qvamycin</em>, <em>Enzoflora</em>, and <em>Flowlact</em>) are manufactured
                under loan license / third-party agreements with accredited WHO-GMP facilities, ensuring compliance, safety, and stability.
              </p>
              <a className="text-link" href="#company-profile">
                Official company profile &amp; MCA details <ArrowDown size={17} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Official Corporate Registration Details */}
          <CompanyProfile />
        </section>

        {/* Marketing Capabilities & Franchise Opportunities */}
        <section className="section capabilities-section" id="services" aria-labelledby="services-title" data-nav-section>
          <div className="shell">
            <div className="section-head section-head-split">
              <div>
                <Eyebrow>Partner With Us</Eyebrow>
                <h2 id="services-title">PCD franchise &amp; distribution.</h2>
              </div>
              <p>
                We offer monopoly distribution rights, promotional inputs, and reliable supply to pharma professionals
                and stockists across India.
              </p>
            </div>
            <MarketingServicesGrid />
          </div>
        </section>

        {/* Quality & Manufacturing Partner Standards */}
        <section className="section quality-section" id="quality" aria-labelledby="quality-title" data-nav-section>
          <div className="quality-orbit" aria-hidden="true" />
          <div className="shell quality-grid">
            <div className="quality-copy">
              <Eyebrow>Quality Assurance</Eyebrow>
              <h2 id="quality-title">
                Certified quality,<br />
                trusted results.
              </h2>
              <p>
                As a marketing firm, our reputation rests on therapeutic outcomes. We only partner with WHO-GMP and cGMP
                certified manufacturing units ensuring verified batch consistency, assay accuracy, and strict stability testing.
              </p>
              <InquiryLink className="button button-light" topic="PCD franchise opportunity" context="Quality documentation request">
                Inquire about quality docs <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
              </InquiryLink>
            </div>
            <div className="quality-panel">
              {marketingPillars.map(({ title, detail, icon: Icon }) => (
                <div className="quality-item" key={title}>
                  <span className="quality-icon">
                    <Icon size={23} strokeWidth={1.65} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="section faq-section" id="faq" aria-labelledby="faq-title" data-nav-section>
          <div className="shell faq-grid">
            <div className="faq-copy">
              <Eyebrow>Frequently Asked Questions</Eyebrow>
              <h2 id="faq-title">Clear answers for partners.</h2>
              <p>Everything you need to know about our business model, products, and partnership terms.</p>
              <a className="text-link" href="#contact">
                Have a custom inquiry? <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="faq-list">
              {questions.map(({ question, answer }, index) => (
                <details className="faq-item" name="deveris-faq" key={question} open={index === 0}>
                  <summary>
                    <span>{question}</span>
                    <span className="faq-icon" aria-hidden="true">
                      <Plus className="faq-plus" size={18} />
                      <Minus className="faq-minus" size={18} />
                    </span>
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact and inquiry section */}
        <section className="section contact-section" id="contact" aria-labelledby="contact-title" data-nav-section>
          <div className="contact-orbit" aria-hidden="true" />
          <div className="shell contact-grid">
            <div className="contact-copy">
              <Eyebrow>Business Inquiries</Eyebrow>
              <h2 id="contact-title">
                Let&apos;s build a <span className="purple-text">strong partnership.</span>
              </h2>
              <p>
                Interested in district PCD rights for Qvamycin, Enzoflora, or Flowlact? Looking to stock our products?
                Reach our commercial team directly.
              </p>

              <BusinessContacts />
            </div>
            <InquiryForm />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="shell footer-grid">
          <div className="footer-brand">
            <Brand />
            <p>{company.legalName}</p>
            <span className="footer-role-badge">Pharmaceutical Marketing Firm</span>
            <a className="footer-registration" href="#company-profile">
              CIN: {company.cin}
            </a>
          </div>
          <nav className="footer-links" aria-label={`Explore ${company.name}`}>
            <h2>Products</h2>
            <a href="#products">Qvamycin Softgel</a>
            <a href="#products">Enzoflora Spores</a>
            <a href="#products">Flowlact Syrup</a>
            <a href="#about">About Firm</a>
          </nav>
          <nav className="footer-links" aria-label={`Connect with ${company.name}`}>
            <h2>Partnership</h2>
            <InquiryLink topic="PCD franchise opportunity">PCD Franchise</InquiryLink>
            <InquiryLink topic="Stockist / Distribution">Distributor / Stockist</InquiryLink>
            <a href="#company-profile">Company Profile</a>
            <a href="#faq">FAQs</a>
            <a href="/b/">View Version B website</a>
          </nav>
          <div className="footer-links footer-contact">
            <h2>Commercial Office</h2>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <a href={company.phone.href}>{company.phone.label}</a>
            <a href="#contact">
              {company.office.city}, {company.office.state} <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="shell footer-bottom">
          <small>
            © {new Date().getFullYear()} {company.legalName}. All rights reserved. Registered OPC in Dewas, Madhya Pradesh.
          </small>
          <a href="#home">
            Back to top <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  );
}
