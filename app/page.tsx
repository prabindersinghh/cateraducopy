import {
  ArrowUpRight,
  BookOpenCheck,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  CircleCheck,
  GraduationCap,
  Handshake,
  HeartHandshake,
  Landmark,
  Leaf,
  MapPin,
  MonitorSmartphone,
  Phone,
  ShieldCheck,
  Sparkles,
  Sprout,
  UsersRound
} from "lucide-react";

const navItems = ["About", "Programs", "Services", "Impact", "Contact"];

const programDomains = [
  {
    title: "Skill Development & Vocational Education",
    icon: GraduationCap,
    points: [
      "Technical trades and construction skills",
      "Hospitality, tourism, retail and marketing",
      "Industry-oriented certification courses",
      "Apprenticeship and self-employment training"
    ]
  },
  {
    title: "IT & Digital Literacy",
    icon: MonitorSmartphone,
    points: [
      "Computer fundamentals and digital tools",
      "Modern online learning methodologies",
      "Digital entrepreneurship support",
      "Technology-enabled capacity building"
    ]
  },
  {
    title: "Healthcare & Paramedical",
    icon: HeartHandshake,
    points: [
      "Healthcare and paramedical training pathways",
      "Health and nutrition development programs",
      "Community wellness awareness",
      "Capacity building for public benefit"
    ]
  },
  {
    title: "Agriculture & Allied Activities",
    icon: Sprout,
    points: [
      "Rural livelihood development",
      "Agriculture and natural resource awareness",
      "Community training programs",
      "Field studies and development initiatives"
    ]
  },
  {
    title: "Green Energy & Sustainability",
    icon: Leaf,
    points: [
      "Renewable energy awareness",
      "Environmental sustainability training",
      "Water resource support initiatives",
      "Community-level development interventions"
    ]
  },
  {
    title: "Entrepreneurship & Startups",
    icon: BriefcaseBusiness,
    points: [
      "Startup initiatives and incubation support",
      "Business mentoring for young founders",
      "Financial literacy for women empowerment",
      "Placement drives and job fairs"
    ]
  }
];

const services = [
  {
    title: "Training Institutes & Courses",
    image:
      "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1200&q=85",
    description:
      "Establishing and managing programs for vocational education, skill development, certifications and capacity building."
  },
  {
    title: "Employment & Entrepreneurship",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85",
    description:
      "Placement drives, job fairs, apprenticeship programs, startup mentoring and self-employment training for youth."
  },
  {
    title: "CSR & Community Development",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85",
    description:
      "Government-funded schemes, CSR projects, awareness campaigns and development interventions in education, health, environment and livelihoods."
  }
];

const commitments = [
  "Collaborate with academic, research, government, NGO and community institutions.",
  "Serve as a resource centre for guidance, counselling and knowledge sharing.",
  "Engage skilled professionals, advisors, volunteers and interns for foundation objects."
];

export default function Home() {
  return (
    <main>
      <header className="siteHeader">
        <a className="brand" href="#home" aria-label="CATR Foundation home">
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
            <a key={item} href={`#${item.toLowerCase()}`}>
              {item}
            </a>
          ))}
        </nav>
      </header>

      <section id="home" className="hero">
        <div className="heroShell">
          <div className="heroCopy">
            <p className="eyebrow">
              <Sparkles size={16} /> Section 8 Foundation | Incorporated 17 March 2026
            </p>
            <h1>Centre for Advanced Training & Research Foundation</h1>
            <p className="heroLead">
              A public-benefit foundation advancing skill development,
              vocational education, entrepreneurship, digital learning and
              community-focused research across India.
            </p>
            <div className="heroActions">
              <a className="button primary" href="#programs">
                Explore Programs <ArrowUpRight size={18} />
              </a>
              <a className="button secondary" href="#contact">
                Partner With Us <Handshake size={18} />
              </a>
            </div>
            <div className="legalPills" aria-label="Foundation registration details">
              <span>
                <ShieldCheck size={18} /> CIN U88900AR2026NPL014390
              </span>
              <span>Section 8 licence no. 181989</span>
              <span>Objects extend to the whole of India</span>
            </div>
          </div>
        </div>
      </section>

      <section className="quickRail" aria-label="Featured foundation work">
        <a href="#programs">
          <CalendarDays size={24} />
          <span>Online Events</span>
          <p>Flexible training in IT, digital literacy, healthcare, agriculture and green energy.</p>
        </a>
        <a href="#programs">
          <UsersRound size={24} />
          <span>Offline Events</span>
          <p>Field-ready workshops, seminars, conferences and awareness programs.</p>
        </a>
        <a href="#services">
          <BookOpenCheck size={24} />
          <span>Research & Consultancy</span>
          <p>Development projects, studies, action research and institutional collaboration.</p>
        </a>
      </section>

      <section id="about" className="about sectionGrid">
        <div className="sectionKicker">
          <p className="eyebrow">About the Foundation</p>
          <h2>Practical education with a public-benefit mandate.</h2>
        </div>
        <div className="aboutCopy">
          <p>
            The Foundation is incorporated under the Companies Act, 2013 as a
            company limited by shares and licensed under Section 8. Its objects
            focus on promoting, establishing and managing training institutions
            for skill development, vocational training, entrepreneurship
            development and capacity building.
          </p>
          <p>
            The Foundation works for youth, women, unemployed persons and
            marginalized communities through education, livelihood training,
            digital learning, innovation, awareness programs and community
            development initiatives.
          </p>
        </div>
      </section>

      <section className="missionBand">
        <article>
          <Landmark size={28} />
          <p className="eyebrow">Vision</p>
          <h3>Accessible excellence for every learner.</h3>
          <p>
            To become a trusted platform for training, research, innovation and
            livelihood advancement, helping people build future-ready skills with
            dignity and confidence.
          </p>
        </article>
        <article>
          <Building2 size={28} />
          <p className="eyebrow">Mission</p>
          <h3>Learning that creates opportunity.</h3>
          <p>
            To deliver industry-oriented education, promote employment,
            strengthen entrepreneurship, collaborate with institutions and
            implement programs that support communities.
          </p>
        </article>
      </section>

      <section id="programs" className="programs">
        <div className="sectionHeader">
          <p className="eyebrow">Domains of Excellence</p>
          <h2>Training pathways shaped around skill, livelihood and development.</h2>
        </div>
        <div className="programGrid">
          {programDomains.map((domain) => {
            const Icon = domain.icon;
            return (
              <article key={domain.title} className="programCard">
                <span className="iconBox">
                  <Icon size={24} />
                </span>
                <h3>{domain.title}</h3>
                <ul>
                  {domain.points.map((point) => (
                    <li key={point}>
                      <CircleCheck size={16} /> {point}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <section className="spotlight">
        <div>
          <p className="eyebrow">Summer Training / Internship & Research Projects</p>
          <h2>Hands-on learning for real-world capability.</h2>
          <p>
            Live workshops, project guidance, internships, seminars and
            community programs connect learners with practical skills,
            meaningful career pathways and local impact.
          </p>
        </div>
        <div className="spotlightStats">
          <strong>2026</strong>
          <span>Year of incorporation</span>
          <strong>1000</strong>
          <span>Equity shares in foundation capital</span>
          <strong>India</strong>
          <span>Objects extend nationwide</span>
        </div>
      </section>

      <section id="services" className="services">
        <div className="sectionHeader">
          <p className="eyebrow">Our Services</p>
          <h2>Education, research support and community development under one roof.</h2>
        </div>
        <div className="serviceStack">
          {services.map((service, index) => (
            <article key={service.title} className="serviceCard">
              <div
                className="serviceImage"
                style={{ backgroundImage: `url(${service.image})` }}
                aria-hidden="true"
              />
              <div>
                <span className="serviceNumber">{String(index + 1).padStart(2, "0")}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="impact" className="impact">
        <div className="impactInner">
          <p className="eyebrow">Foundation Commitments</p>
          <h2>Built for collaboration, accountability and public benefit.</h2>
          <div className="commitments">
            {commitments.map((commitment) => (
              <article key={commitment}>
                <CircleCheck size={18} />
                <p>{commitment}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer id="contact" className="footer">
        <div className="footerMain">
          <a className="brand footerBrand" href="#home" aria-label="CATR Foundation home">
            <img
              className="brandLogo"
              src="/catrf-logo.png"
              width={1414}
              height={372}
              alt="CATRF — Centre for Advanced Training & Research Foundation"
            />
          </a>
          <p>
            Registered office: Capital ESDI, Pvt Obt Bldg, Opposite Banglow No.
            4, Itanagar, Papum Pare - 791111, Arunachal Pradesh.
          </p>
          <p className="footerMeta">
            Company limited by shares, licensed under Section 8 of the Companies
            Act, 2013. Promoted by founding directors Ajay Kumar Arya & Meena
            Gyadi.
          </p>
        </div>
        <div className="contactGrid">
          <a href="mailto:director@catredu.com">
            <span>Email</span>
            director@catredu.com
          </a>
          <a href="tel:+918887565470">
            <Phone size={18} />
            +91-8887565470
          </a>
          <a href="https://maps.google.com/?q=Itanagar%2C%20Arunachal%20Pradesh" target="_blank">
            <MapPin size={18} />
            Itanagar, Arunachal Pradesh
          </a>
        </div>
        <p className="copyright">
          © 2026 Centre for Advanced Training & Research Foundation. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
