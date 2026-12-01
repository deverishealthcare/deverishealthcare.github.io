import {
  ArrowDown, ArrowRight, ArrowUpRight, ArrowUp, Building2, ClipboardCheck, Handshake,
  MapPin, Megaphone, Minus, Plus, ShieldCheck, Truck,
} from "lucide-react";
import type { ReactNode } from "react";
import { Brand } from "@/components/brand";
import { BusinessContacts, CompanyProfile } from "@/components/company-details";
import { InquiryForm, InquiryLink } from "@/components/inquiry-form";
import { CapabilityGrid, ProductGrid } from "@/components/offerings";
import { SiteHeader } from "@/components/site-header";
import { assetUrl } from "@/lib/assets";
import { company } from "@/lib/company";
import { questions } from "@/lib/site-content";

const commitments = [
  { title: "Pharmaceutical marketing", detail: "Brands promoted to healthcare professionals", icon: Megaphone },
  { title: "Distribution & franchise", detail: "PCD partnerships across India", icon: Truck },
  { title: "One Person Company", detail: `Registered with ${company.roc}`, icon: Building2 },
];

const qualityPillars = [
  { title: "Ethical promotion", detail: "Prescription products are promoted to healthcare professionals with accurate product information.", icon: ShieldCheck },
  { title: "Product information & documents", detail: "Share the specifications, certificates, or batch records you need and we will confirm what applies to your inquiry.", icon: ClipboardCheck },
  { title: "Partner support", detail: "We coordinate with our partner manufacturing facilities on quality, packaging, and supply for our partners.", icon: Handshake },
];

function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`.trim()}><span aria-hidden="true" />{children}</p>;
}

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <section className="hero" id="home" aria-labelledby="hero-title" data-nav-section>
          <div className="hero-image" aria-hidden="true">
            <img src={assetUrl("/images/hero-research.jpg")} alt="" fetchPriority="high" />
          </div>
          <div className="hero-orbit" aria-hidden="true" />
          <div className="shell hero-inner">
            <Eyebrow className="hero-kicker">Pharmaceutical marketing</Eyebrow>
            <h1 id="hero-title">Better science.<br /><span>Healthier lives.</span></h1>
            <p className="hero-description">{company.description}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#portfolio">Explore our products <ArrowRight size={18} strokeWidth={2} aria-hidden="true" /></a>
              <a className="button button-outline" href="#about">About us <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="shell hero-overlay">
            <div className="hero-badge">
              <span className="hero-badge-icon"><MapPin size={21} strokeWidth={1.75} aria-hidden="true" /></span>
              <span><strong>Based in {company.office.city}</strong><small>{company.office.state}, {company.office.country}</small></span>
            </div>
          </div>
        </section>

        <div className="proof-band" aria-label={`At a glance: ${company.name}`}>
          <ul className="shell proof-list">
            {commitments.map(({ title, detail, icon: Icon }) => (
              <li className="proof-item" key={title}>
                <span className="icon-tile"><Icon size={23} strokeWidth={1.7} aria-hidden="true" /></span>
                <span><strong>{title}</strong><small>{detail}</small></span>
              </li>
            ))}
          </ul>
        </div>

        <section className="section capabilities-section" id="capabilities" aria-labelledby="capabilities-title" data-nav-section>
          <div className="shell">
            <div className="section-head section-head-split">
              <div>
                <Eyebrow>What we do</Eyebrow>
                <h2 id="capabilities-title">Marketing that reaches the right hands.</h2>
              </div>
              <p>We are a marketing company. We promote our brands, build distribution and franchise partnerships, and coordinate supply with our partner manufacturing facilities.</p>
            </div>
            <CapabilityGrid />
          </div>
        </section>

        <section className="section about-section" id="about" aria-labelledby="about-title" data-nav-section>
          <div className="shell about-grid">
            <div className="about-visual">
              <div className="about-photo" aria-hidden="true">
                <img src={assetUrl("/images/about-lab.jpg")} alt="" loading="lazy" />
              </div>
              <div className="about-note">
                <span className="icon-tile"><MapPin size={22} strokeWidth={1.7} aria-hidden="true" /></span>
                <span><strong>Registered in {company.office.city}</strong><small>{company.office.state}, {company.office.country}</small></span>
              </div>
            </div>
            <div className="about-copy">
              <Eyebrow>About Deveris</Eyebrow>
              <h2 id="about-title">Science in service<br className="about-break" /> <span className="purple-text">of people.</span></h2>
              <p><strong>{company.legalName}</strong> is a One Person Company registered in Dewas, Madhya Pradesh, and a pharmaceutical marketing company.</p>
              <p>{company.productsNote}</p>
              <a className="text-link" href="#company-profile">View company profile <ArrowDown size={17} strokeWidth={2} aria-hidden="true" /></a>
            </div>
          </div>
          <CompanyProfile />
        </section>

        <section className="section portfolio-section" id="portfolio" aria-labelledby="portfolio-title" data-nav-section>
          <div className="shell">
            <div className="section-head section-head-split">
              <div>
                <Eyebrow>Our initial range</Eyebrow>
                <h2 id="portfolio-title">Products we market.</h2>
              </div>
              <p>Our starting range covers women’s care, probiotic, and digestive care. Select a product to inquire about availability and partnership opportunities.</p>
            </div>
            <ProductGrid />
          </div>
        </section>

        <section className="section quality-section" id="quality" aria-labelledby="quality-title" data-nav-section>
          <div className="quality-orbit" aria-hidden="true" />
          <div className="shell quality-grid">
            <div className="quality-copy">
              <Eyebrow>Quality &amp; integrity</Eyebrow>
              <h2 id="quality-title">Marketing with<br /> integrity.</h2>
              <p>We promote prescription products responsibly and support our partners with accurate information and documentation.</p>
              <InquiryLink className="button button-light" topic="Quality & documentation">Ask about documentation <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" /></InquiryLink>
            </div>
            <div className="quality-panel">
              {qualityPillars.map(({ title, detail, icon: Icon }) => (
                <div className="quality-item" key={title}>
                  <span className="quality-icon"><Icon size={23} strokeWidth={1.65} aria-hidden="true" /></span>
                  <div><h3>{title}</h3><p>{detail}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section faq-section" id="faq" aria-labelledby="faq-title" data-nav-section>
          <div className="shell faq-grid">
            <div className="faq-copy">
              <Eyebrow>Good to know</Eyebrow>
              <h2 id="faq-title">Frequently asked questions.</h2>
              <p>Answers about our marketing business, products, and partnerships.</p>
              <a className="text-link" href="#contact">Still have a question? <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
            <div className="faq-list">
              {questions.map(({ question, answer }, index) => (
                <details className="faq-item" name="deveris-faq" key={question} open={index === 0}>
                  <summary>
                    <span>{question}</span>
                    <span className="faq-icon" aria-hidden="true"><Plus className="faq-plus" size={18} /><Minus className="faq-minus" size={18} /></span>
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact" aria-labelledby="contact-title" data-nav-section>
          <div className="contact-orbit" aria-hidden="true" />
          <div className="shell contact-grid">
            <div className="contact-copy">
              <Eyebrow>Get in touch</Eyebrow>
              <h2 id="contact-title">Let’s talk about <span className="purple-text">your project.</span></h2>
              <p>Have a product, distribution, or franchise inquiry? Reach us directly or send a message using the form.</p>
              <BusinessContacts />
            </div>
            <InquiryForm />
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="shell footer-grid">
          <div className="footer-brand">
            <Brand />
            <p>{company.legalName}</p>
            <a className="footer-registration" href="#company-profile">CIN: {company.cin}</a>
          </div>
          <nav className="footer-links" aria-label={`Explore ${company.name}`}>
            <h2>Explore</h2>
            <a href="#about">About us</a>
            <a href="#capabilities">What we do</a>
            <a href="#portfolio">Products</a>
            <a href="#quality">Quality</a>
          </nav>
          <nav className="footer-links" aria-label={`Connect with ${company.name}`}>
            <h2>Company</h2>
            <a href="#company-profile">Company profile</a>
            <a href="#faq">FAQs</a>
            <InquiryLink topic="Distribution & franchise">Partner with us</InquiryLink>
          </nav>
          <div className="footer-links footer-contact">
            <h2>Get in touch</h2>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <a href={company.phone.href}>{company.phone.label}</a>
            <a href="#contact">{company.office.city}, {company.office.state} <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="shell footer-bottom">
          <small>© {new Date().getFullYear()} {company.legalName}.</small>
          <a href="#home">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
        </div>
      </footer>
    </>
  );
}
