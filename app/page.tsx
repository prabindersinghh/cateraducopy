import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  GraduationCap,
  HeartHandshake,
  MapPin,
  Menu
} from "lucide-react";

const navItems = [
  { label: "Foundation", href: "#about" },
  { label: "Mandate", href: "#mandate" },
  { label: "Programs", href: "#programs" },
  { label: "Governance", href: "#governance" },
  { label: "Contact", href: "#contact" }
];

const domains = [
  {
    name: "Skill Development & Vocational Education",
    detail:
      "Technical trades, certification courses, apprenticeships and self-employment training."
  },
  {
    name: "IT & Digital Literacy",
    detail:
      "Computer fundamentals, digital tools and modern online learning for a connected workforce."
  },
  {
    name: "Healthcare & Paramedical",
    detail:
      "Paramedical pathways, health and nutrition programmes and community wellness."
  },
  {
    name: "Agriculture & Allied Activities",
    detail:
      "Rural livelihoods, natural-resource awareness and field-based development work."
  },
  {
    name: "Hospitality & Tourism",
    detail:
      "Service, tourism and front-of-house skills for a growing regional economy."
  },
  {
    name: "Retail & Marketing",
    detail:
      "Customer-facing, sales and market-readiness training for first jobs and enterprise."
  },
  {
    name: "Construction & Technical Trades",
    detail:
      "Site-ready technical skills and industry-oriented trade certification."
  },
  {
    name: "Green Energy & Sustainability",
    detail:
      "Renewable energy awareness, water resources and environmental programmes."
  }
];

const pillars = [
  {
    title: "Training Institutes & Certification",
    icon: GraduationCap,
    body: "We establish and run institutes for vocational education and capacity building, with industry-oriented certification delivered alongside Government bodies, Sector Skill Councils and the NSDC."
  },
  {
    title: "Employment & Entrepreneurship",
    icon: Building2,
    body: "Placement drives, job fairs and apprenticeships connect learners to work, while incubation and mentoring help young founders and women entrepreneurs begin."
  },
  {
    title: "CSR & Community Development",
    icon: HeartHandshake,
    body: "We carry out government-funded schemes and CSR projects across education, health, environment and livelihoods for rural and underprivileged communities."
  }
];

const facts = [
  { value: "2026", label: "Incorporated under the Companies Act, 2013" },
  { value: "Whole of India", label: "Geographic mandate set by the charter" },
  { value: "Section 8", label: "Non-profit, public-benefit licence" },
  { value: "8 domains", label: "Of training and development" }
];

const record = [
  { term: "Legal form", value: "Company limited by shares · Section 8" },
  { term: "Corporate identity no.", value: "U88900AR2026NPL014390" },
  { term: "Section 8 licence", value: "181989" },
  { term: "Date of incorporation", value: "17 March 2026" },
  { term: "Registered office", value: "Itanagar, Papum Pare, Arunachal Pradesh" },
  { term: "Authorised capital", value: "₹10,000 · 1,000 equity shares" },
  { term: "Founding directors", value: "Ajay Kumar Arya · Meena Gyadi" }
];

const commitments = [
  "Collaborate with academic, research, government, NGO and community institutions on projects and action research.",
  "Serve as a resource centre for guidance, counselling and the sharing of knowledge.",
  "Engage skilled professionals, advisors, volunteers and interns in pursuit of the Foundation’s objects."
];

export default function Home() {
  return (
    <main>
      <div className="utilityBar">
        <span>Registered Section 8 Non-Profit · Government of India</span>
        <span className="mono">CIN&nbsp;·&nbsp;U88900AR2026NPL014390</span>
      </div>

      <header className="siteHeader">
        <a className="brand" href="#home" aria-label="CATRF home">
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
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
          <a className="navCta" href="#contact">
            Partner with us <ArrowRight size={15} />
          </a>
        </nav>
        <details className="mobileNav">
          <summary aria-label="Open menu">
            <Menu size={22} />
          </summary>
          <div className="mobileNavSheet">
            {navItems.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
            <a className="mobileNavCta" href="#contact">
              Partner with us <ArrowRight size={15} />
            </a>
          </div>
        </details>
      </header>

      <section id="home" className="hero">
        <div className="heroGrid" aria-hidden="true" />
        <img
          className="heroEmblem"
          src="/emblem-white.png"
          width={512}
          height={512}
          alt=""
          aria-hidden="true"
        />
        <div className="heroShell">
          <div className="heroCopy">
            <p className="eyebrow eyebrowOnDark">
              Section 8 Foundation · Est. 2026 · Arunachal Pradesh, India
            </p>
            <h1>
              Skills, livelihoods and research for the talent India
              <span className="accentWord"> hasn’t reached yet.</span>
            </h1>
            <p className="heroLead">
              The Centre for Advanced Training &amp; Research Foundation is a
              public-benefit institution advancing vocational education,
              entrepreneurship, digital literacy and applied research — for
              youth, women and marginalized communities across the country.
            </p>
            <div className="heroActions">
              <a className="button primary" href="#mandate">
                Explore the mandate <ArrowUpRight size={18} />
              </a>
              <a className="button ghost" href="#contact">
                Partner with us
              </a>
            </div>
          </div>
          <dl className="heroCreds">
            <div>
              <dt>Incorporated</dt>
              <dd className="mono">17 March 2026</dd>
            </div>
            <div>
              <dt>Section 8 licence</dt>
              <dd className="mono">No. 181989</dd>
            </div>
            <div>
              <dt>Mandate</dt>
              <dd className="mono">Whole of India</dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="about" className="about reveal">
        <div className="aboutHead">
          <p className="eyebrow">The Foundation</p>
          <h2>
            An institution built on a public charter, not private gain.
          </h2>
        </div>
        <div className="aboutBody">
          <p>
            CATRF is incorporated under the Companies Act, 2013 and licensed
            under Section 8 as a non-profit company. Its objects focus on
            promoting, establishing and managing institutions for skill
            development, vocational training, entrepreneurship and capacity
            building — work directed at youth, women, the unemployed and
            communities the formal economy reaches last.
          </p>
          <p>
            Founded by <strong>Ajay Kumar Arya</strong> and{" "}
            <strong>Meena Gyadi</strong>, the Foundation pairs practical
            education with applied research, digital learning and community
            development, and collaborates with government, academic and civil
            institutions to deliver it at scale.
          </p>
          <figure className="charterQuote">
            <blockquote>
              “The income and property of the company shall be applied solely
              for the promotion of its objects.”
            </blockquote>
            <figcaption className="mono">
              — Memorandum of Association, Clause 5
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="mandate" className="mandate reveal">
        <div className="sectionHead">
          <p className="eyebrow">What we do</p>
          <h2>Eight domains of training and development.</h2>
          <p className="sectionLede">
            Drawn directly from the Foundation’s charter — the sectors in which
            we train, certify and create work.
          </p>
        </div>
        <ol className="domainList">
          {domains.map((domain, index) => (
            <li key={domain.name} className="domainRow">
              <span className="domainIndex mono">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{domain.name}</h3>
              <p>{domain.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="programs" className="programs reveal">
        <div className="sectionHead">
          <p className="eyebrow">How we deliver</p>
          <h2>Three ways the charter becomes work on the ground.</h2>
        </div>
        <div className="pillarGrid">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article key={pillar.title} className="pillarCard">
                <span className="pillarIcon">
                  <Icon size={22} strokeWidth={1.75} />
                </span>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="factBand reveal">
        <div className="factInner">
          {facts.map((fact) => (
            <div key={fact.value} className="factItem">
              <strong>{fact.value}</strong>
              <span>{fact.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="governance" className="governance reveal">
        <div className="govHead">
          <p className="eyebrow">Governance &amp; record</p>
          <h2>Accountable by charter, on the public record.</h2>
          <p className="sectionLede">
            A Section 8 company is bound to apply every rupee to its objects.
            These are the particulars on file with the Registrar of Companies.
          </p>
          <div className="commitList">
            {commitments.map((commitment) => (
              <p key={commitment}>{commitment}</p>
            ))}
          </div>
        </div>
        <dl className="recordTable">
          {record.map((row) => (
            <div key={row.term} className="recordRow">
              <dt>{row.term}</dt>
              <dd className="mono">{row.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="contact" className="cta reveal">
        <div className="ctaInner">
          <div>
            <p className="eyebrow eyebrowOnDark">Partner with the Foundation</p>
            <h2>
              For government, CSR and institutional partners ready to build.
            </h2>
            <p className="ctaLede">
              We work with ministries, sector skill councils, corporates and
              community organisations to design, fund and run programmes. Tell
              us what you want to build.
            </p>
          </div>
          <div className="ctaContacts">
            <a href="mailto:director@catredu.com">
              <span>Email the director</span>
              <strong className="mono">director@catredu.com</strong>
            </a>
            <a href="tel:+918887565470">
              <span>Call us</span>
              <strong className="mono">+91 88875 65470</strong>
            </a>
          </div>
        </div>
      </section>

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
    </main>
  );
}
