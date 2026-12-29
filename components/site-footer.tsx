import Link from "next/link";
import { Brand } from "./brand";
import { Icon } from "./icon";
import { company, navigation } from "@/data/site";
import { ScrollReveal } from "./ui/scroll-reveal";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <ScrollReveal className="container footer-grid" variant="fade-in">
        <div><Brand /><p>An agricultural commodity trading brand of {company.parent} ({company.parentShort}), connecting Nigerian sourcing opportunities with domestic and international buyers.</p></div>
        <div><h2>Quick Links</h2><ul>{navigation.map((item) => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul></div>
        <div><h2>Our Services</h2><ul><li><Link href="/sourcing">Commodity Sourcing</Link></li><li><Link href="/#sourcing">Brokerage</Link></li><li><Link href="/quality-assurance">Quality Coordination</Link></li><li><Link href="/export-logistics">Export & Logistics</Link></li></ul></div>
        <div><h2>Contact</h2><p className="footer-location"><Icon name="pin" />{company.address}</p><Link href="/#contact">Contact options <Icon name="arrow" /></Link></div>
      </ScrollReveal>
      <div className="footer-bottom"><div className="container"><span>© 2026 {company.brand}. All rights reserved.</span><span>A brand of {company.parent}</span></div></div>
    </footer>
  );
}
