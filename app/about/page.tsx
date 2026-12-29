import type { Metadata } from "next";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { EnquiryButton } from "@/components/enquiry-button";
import { Icon } from "@/components/icon";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { businessFocus, coreValues } from "@/data/about";
import { company } from "@/data/site";
import "./about.css";

export const metadata: Metadata = {
  title: "About Us | Afro Commodities",
  description: "Learn about Afro Commodities, the agricultural commodity trading division of Bold Gab Ayomikun Investment Limited in Ogun State, Nigeria.",
  openGraph: {
    title: "About Us | Afro Commodities",
    description: "Meet the agricultural commodity sourcing brand of Bold Gab Ayomikun Investment Limited.",
    type: "website",
  },
};

export default function AboutPage() {
  const { props: mobileIntro } = getImageProps({
    src: "/images/about/company-introduction-mobile.webp",
    alt: "",
    width: 800,
    height: 800,
    sizes: "(max-width: 380px) 100vw, 45vw",
  });
  return (
    <main id="main-content" className="about-page">
      <section className="about-hero">
        <Image className="about-hero-image" src="/images/about/about-hero.webp" alt="" fill priority sizes="100vw" />
        <div className="about-hero-overlay" />
        <div className="container about-hero-content">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/"><Icon name="home" /> Home</Link><span aria-hidden="true">›</span><span aria-current="page">About Us</span>
          </nav>
          <h1>About <em>Afro Commodities</em></h1>
          <span className="gold-rule" />
          <p>The agricultural commodity trading division of {company.parent}<span className="hero-market-text">, connecting Nigerian agricultural commodities to domestic and global markets</span>.</p>
        </div>
      </section>

      <div className="container about-body">
        <ScrollReveal className="about-introduction" variant="fade-up">
          <div>
            <h2>Our Company</h2><span className="gold-rule" />
            <p>{company.brand} is the agricultural commodity trading division of {company.parent}. We facilitate sourcing, procurement and brokerage for domestic and international buyers.</p>
            <a className="button button-gold" href="#corporate-identity">Our Corporate Identity <Icon name="arrow" /></a>
          </div>
          <div className="photo about-intro-photo">
            <picture>
              <source media="(max-width: 760px)" srcSet={mobileIntro.srcSet} sizes={mobileIntro.sizes} />
              <Image src="/images/about/company-introduction.webp" alt="Illustration of a farmer and business representative discussing crops in a field" fill sizes="(max-width: 760px) 45vw, 55vw" />
            </picture>
          </div>
        </ScrollReveal>

        <div className="about-identity-grid">
          <ScrollReveal className="identity-panel" variant="fade-up">
            <section id="corporate-identity" className="identity-card">
              <h2><Icon name="building" /> Our Corporate Identity</h2>
              <dl>
                <div><dt>Registered Company</dt><dd>{company.parent}</dd></div>
                <div><dt>RC Number</dt><dd>{company.registrationNumber}</dd></div>
                <div><dt>Trading Brand</dt><dd>{company.brand}</dd></div>
                <div><dt>Registered Address</dt><dd>{company.address}</dd></div>
              </dl>
            </section>
          </ScrollReveal>
          <ScrollReveal className="identity-panel" staggerIndex={1}>
            <section className="purpose-card"><h2><Icon name="eye" /> Our Vision</h2><span className="gold-rule" />
              <p>To become a globally recognised African agricultural commodity sourcing and trading company.</p>
            </section>
          </ScrollReveal>
          <ScrollReveal className="identity-panel" staggerIndex={2}>
            <section className="purpose-card"><h2><Icon name="target" /> Our Mission</h2><span className="gold-rule" />
              <p>To connect African agricultural producers with domestic and international markets through reliable sourcing, quality assurance and transparent transactions.</p>
            </section>
          </ScrollReveal>
        </div>

        <section className="values-section">
          <h2>Our Core Values</h2><span className="gold-rule" />
          <ul className="values-list">
            {coreValues.map((value, index) => <li key={value.name}>
              <ScrollReveal staggerIndex={index} className="value-reveal"><div className="value-item" title={value.meaning}>
                <Icon name={value.icon} /><span>{value.name}</span>
              </div></ScrollReveal>
            </li>)}
          </ul>
        </section>

        <div className="focus-grid">
          {businessFocus.map((item, index) => <ScrollReveal key={item.title} className="focus-reveal" staggerIndex={index % 2}>
            <section className={`focus-card focus-card-${index}`}>
              <div className="focus-photo"><Image src={item.image} alt="" fill sizes="(max-width: 760px) 32vw, 24vw" /></div>
              <div className="focus-copy"><h2><Icon name={item.icon} /> {item.title}</h2><span className="gold-rule" /><p>{item.text}</p></div>
            </section>
          </ScrollReveal>)}
        </div>
        <p className="about-image-note">Images are illustrative.</p>

        <ScrollReveal className="about-cta" variant="fade-up">
          <section className="about-cta-content">
            <div><h2>Let’s Work Together</h2><span className="gold-rule" /></div>
            <p>Partner with Afro Commodities for agricultural commodity sourcing and trading enquiries.</p>
            <div className="about-cta-actions">
              <EnquiryButton icon="mail">Request a Quotation</EnquiryButton>
              <EnquiryButton type="supplier" className="button button-outline-light" icon="users">Partner With Us</EnquiryButton>
              <EnquiryButton type="contact" className="button button-outline-light" icon="mail">Contact Us</EnquiryButton>
            </div>
          </section>
        </ScrollReveal>
      </div>
    </main>
  );
}

