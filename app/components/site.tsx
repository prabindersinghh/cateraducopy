import { ArrowRight, MapPin, Menu } from "lucide-react";

export const navItems: Array<{
  label: string;
  href: string;
  special?: boolean;
}> = [
  { label: "Foundation", href: "/#about" },
  { label: "Mandate", href: "/#mandate" },
  { label: "Programs", href: "/#programs" },
  { label: "Potential Coaching", href: "/potential-coaching", special: true },
  { label: "Governance", href: "/#governance" },
  { label: "Contact", href: "/#contact" }
];

export function SiteHeader() {
  return (
    <header className="siteHeader">
      <a className="brand" href="/" aria-label="CATRF home">
        <img
          className="brandLogo"
          src="/catrf-logo.png"
          width={1414}
          height={372}
          alt="CATRF — Centre for Advanced Training & Research Foundation"
        />
      </a>
      <nav className="nav" aria-label="Primary navigation">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className={item.special ? "navSpecial" : undefined}
          >
            {item.label}
          </a>
        ))}
        <a className="navCta" href="/#contact">
          Partner with us <ArrowRight size={15} />
        </a>
      </nav>
      <details className="mobileNav">
        <summary aria-label="Open menu">
          <Menu size={22} />
        </summary>
        <div className="mobileNavSheet">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={item.special ? "navSpecial" : undefined}
            >
              {item.label}
            </a>
          ))}
          <a className="mobileNavCta" href="/#contact">
            Partner with us <ArrowRight size={15} />
          </a>
        </div>
      </details>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footerTop">
        <div className="footerBrandCol">
          <img
            className="footerLogo"
            src="/catrf-logo.png"
            width={1414}
            height={372}
            alt="CATRF — Centre for Advanced Training & Research Foundation"
          />
          <p>
            A public-benefit foundation advancing skills, livelihoods and
            research across India.
          </p>
        </div>
        <div className="footerCols">
          <div>
            <h4>Foundation</h4>
            {navItems.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>
          <div>
            <h4>Registered office</h4>
            <p className="footerAddr">
              Capital ESDI, Pvt Obt Bldg, Opposite Banglow No. 4, Itanagar,
              Papum Pare — 791111, Arunachal Pradesh.
            </p>
            <a
              href="https://maps.google.com/?q=Itanagar%2C%20Arunachal%20Pradesh"
              target="_blank"
              rel="noreferrer"
              className="footerMapLink"
            >
              <MapPin size={15} /> View on map
            </a>
          </div>
          <div>
            <h4>Contact</h4>
            <a href="mailto:director@catredu.com">director@catredu.com</a>
            <a href="tel:+918887565470">+91 88875 65470</a>
          </div>
        </div>
      </div>
      <div className="footerBase">
        <p className="mono">
          CIN U88900AR2026NPL014390 · Section 8 Licence 181989 · Company
          limited by shares
        </p>
        <p>
          © 2026 Centre for Advanced Training &amp; Research Foundation. All
          rights reserved.
        </p>
      </div>
    </footer>
  );
}
