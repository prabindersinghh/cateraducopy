import type { Metadata } from "next";
import {
  ArrowUpRight,
  Award,
  BedDouble,
  FileText,
  Laptop
} from "lucide-react";
import { SiteHeader, SiteFooter } from "../components/site";

export const metadata: Metadata = {
  title: "Potential Coaching — A CATRF Institution",
  description:
    "Potential Coaching & Career Counselling (PC3), Itanagar's premier institute for JEE (Main + Advanced) and NEET-UG preparation, is now part of the Centre for Advanced Training & Research Foundation. Five courses, from Class 9 to post-Class 12.",
  openGraph: {
    title: "Potential Coaching — A CATRF Institution",
    description:
      "Itanagar's premier JEE & NEET coaching institute, now operating under the Centre for Advanced Training & Research Foundation.",
    images: ["/catrf-logo.png"],
    type: "website"
  }
};

const courses = [
  {
    name: "Pre-Foundation",
    meta: "12 months · Classes 9 & 10 · NEET/JEE groundwork",
    detail:
      "An early start for serious aspirants — the Class IX and X syllabus taught with an emphasis on understanding and application, so the leap to Class 11 physics, chemistry and mathematics lands on solid ground.",
    chips: ["Concept-first teaching", "Class IX–X syllabus", "Exam temperament, early"]
  },
  {
    name: "Foundation",
    meta: "2 years · Classes 11 & 12 · NEET + JEE + Boards",
    detail:
      "The full two-year preparation — in-depth conceptual classes with ample time to go into the depths of every topic and practise its applications, aimed at NEET and JEE alongside the Class 12 board exams.",
    chips: [
      "In-depth conceptual classes",
      "Specialised study material",
      "Periodic tests & CPPs",
      "Doubt sessions"
    ]
  },
  {
    name: "Target 12",
    meta: "12 months · Class 12 · Same-year attempt",
    detail:
      "For students appearing for JEE or NEET in the same year as their boards, without a drop year — intensive classroom teaching from precise, expert-prepared subject modules, with practice problems after every lesson.",
    chips: [
      "Expert subject modules",
      "Daily practice problems",
      "Latest-pattern mock tests",
      "Doubt-clearing sessions"
    ]
  },
  {
    name: "Repeaters",
    meta: "12 months · 10-month core · Post-Class 12",
    detail:
      "A rigorous second run at NEET or JEE for Class 12 graduates. The complete syllabus in a ten-month core with no compromise on detailed analysis or numerical practice — integrated with a full test-series and study-material package.",
    chips: [
      "Periodic tests every 3 weeks",
      "Test series included",
      "Complete study material",
      "Highly interactive classes"
    ]
  },
  {
    name: "Crash Course",
    meta: "45 days · Final sprint before the exam",
    detail:
      "A focused sprint in the weeks before the exam — core concepts, time management and problem-solving speed, built up through maximum practice papers and dedicated doubt sessions.",
    chips: [
      "Concept consolidation",
      "Time management",
      "Maximum practice papers",
      "Confidence building"
    ]
  }
];

const departments = [
  {
    name: "Physics",
    line: "Concept-first classes with rigorous numerical practice."
  },
  {
    name: "Chemistry",
    line: "Physical, organic and inorganic — taught in depth."
  },
  {
    name: "Mathematics",
    line: "Rigour and speed for JEE problem-solving."
  },
  {
    name: "Biology",
    line: "NCERT-anchored mastery for NEET-UG."
  }
];

const support = [
  {
    title: "Scholarships",
    icon: Award,
    body: "Merit scholarships awarded through the Potential entrance exam and on past academic record — Class 10, 11 and 12 marks and prior competitive-exam qualifications."
  },
  {
    title: "Hostel & residential support",
    icon: BedDouble,
    body: "Hostel accommodation for outstation students, so learners from across Arunachal Pradesh can study in Itanagar without worrying about where to stay."
  },
  {
    title: "Online mock tests",
    icon: Laptop,
    body: "Regular mock tests on the latest NEET and JEE patterns, delivered through the institute's online examination portal.",
    link: { label: "exam.pc3.in", href: "https://exam.pc3.in/" }
  },
  {
    title: "Admissions, online & offline",
    icon: FileText,
    body: "Apply online or at the campus. The prospectus, fee structure and hostel forms are available from the institute directly.",
    link: { label: "pc3.in", href: "https://pc3.in/" }
  }
];

export default function PotentialCoaching() {
  return (
    <main>
      <div className="utilityBar">
        <span>Potential Coaching &amp; Career Counselling · A CATRF Institution</span>
        <span className="mono">Mon–Sat 09:00–19:00 · Sun 15:00–19:00</span>
      </div>

      <SiteHeader />

      <section className="hero heroCompact">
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
              A CATRF Institution · Itanagar, Arunachal Pradesh
            </p>
            <h1>
              Potential Coaching,
              <span className="accentWord"> now under the Foundation.</span>
            </h1>
            <p className="heroLead">
              Potential Coaching &amp; Career Counselling — Itanagar&rsquo;s
              premier institute for JEE (Main + Advanced) and NEET-UG
              preparation — has been taken over by the Centre for Advanced
              Training &amp; Research Foundation. Its faculty, courses and
              campus now serve a public-benefit charter.
            </p>
            <div className="heroActions">
              <a className="button primary" href="#courses">
                View the courses <ArrowUpRight size={18} />
              </a>
              <a className="button ghost" href="#admissions">
                Admissions &amp; contact
              </a>
            </div>
          </div>
          <dl className="heroCreds">
            <div>
              <dt>Focus</dt>
              <dd className="mono">JEE · NEET-UG · Boards</dd>
            </div>
            <div>
              <dt>Campus</dt>
              <dd className="mono">Itanagar, Arunachal Pradesh</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd className="mono">A CATRF institution</dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="institute" className="about reveal">
        <div className="aboutHead">
          <p className="eyebrow">The institute</p>
          <h2>A coaching institute, carried into a public charter.</h2>
        </div>
        <div className="aboutBody">
          <p>
            <strong>Potential Coaching &amp; Career Counselling</strong> — PC3
            to its students — has prepared aspirants in Itanagar for JEE (Main
            + Advanced), JEE (Main) and NEET-UG, building strong foundations of
            knowledge and concept for competitive exams and board-level
            education alike, with an experienced and dedicated faculty.
          </p>
          <p>
            The institute now operates under CATRF. Its five courses and four
            subject departments add academic coaching and career counselling to
            the Foundation&rsquo;s skilling mandate — and, as with everything
            the Foundation runs, its income is applied solely to its
            public-benefit objects, not private gain.
          </p>
          <figure className="charterQuote">
            <blockquote>
              &ldquo;To our students, we impart value-based education and
              individual attention.&rdquo;
            </blockquote>
            <figcaption className="mono">
              — Potential Coaching &amp; Career Counselling
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="courses" className="coursesSection reveal">
        <div className="sectionHead">
          <p className="eyebrow">The courses</p>
          <h2>One ladder, from Class 9 to the final attempt.</h2>
          <p className="sectionLede">
            Five programmes carried over from Potential Coaching — enter at
            whichever rung matches where you are, from an early start in Class
            9 to a focused sprint before the exam.
          </p>
        </div>
        <div className="courseList">
          {courses.map((course, index) => (
            <article key={course.name} className="courseCard">
              <span className="courseIndex mono">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="courseMeta mono">{course.meta}</p>
                <h3>{course.name}</h3>
                <p className="courseDetail">{course.detail}</p>
                <div className="courseChips">
                  {course.chips.map((chip) => (
                    <span key={chip}>{chip}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="deptBand reveal" aria-label="Departments">
        <div className="deptShell">
          <p className="eyebrow eyebrowOnDark">The departments</p>
          <h2>Four departments behind every course.</h2>
          <div className="deptGrid">
            {departments.map((dept) => (
              <div key={dept.name} className="factItem">
                <strong>{dept.name}</strong>
                <span>{dept.line}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="admissions" className="supportSection reveal">
        <div className="sectionHead">
          <p className="eyebrow">Admissions &amp; student support</p>
          <h2>Built so distance and means are not the barrier.</h2>
        </div>
        <div className="supportGrid">
          {support.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="pillarCard">
                <span className="pillarIcon">
                  <Icon size={22} strokeWidth={1.75} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                {item.link ? (
                  <a
                    className="supportLink"
                    href={item.link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.link.label} <ArrowUpRight size={15} />
                  </a>
                ) : null}
              </article>
            );
          })}
        </div>
      </section>

      <section id="contact" className="cta reveal">
        <div className="ctaInner">
          <div>
            <p className="eyebrow eyebrowOnDark">Join the next batch</p>
            <h2>Speak to the institute.</h2>
            <p className="ctaLede">
              For admissions, scholarships, the fee structure or hostel places,
              reach Potential Coaching directly. For partnerships with the
              Foundation, <a className="ctaInlineLink" href="/#contact">contact CATRF</a>.
            </p>
            <p className="ctaHours mono">
              Mon–Sat 09:00–19:00 · Sun 15:00–19:00
            </p>
          </div>
          <div className="ctaContacts">
            <a href="tel:+918729985745">
              <span>Call the institute</span>
              <strong className="mono">+91 87299 85745</strong>
            </a>
            <a href="mailto:pc3.edu@gmail.com">
              <span>Email admissions</span>
              <strong className="mono">pc3.edu@gmail.com</strong>
            </a>
            <a href="https://pc3.in/" target="_blank" rel="noreferrer">
              <span>Institute website</span>
              <strong className="mono">
                pc3.in <ArrowUpRight size={16} />
              </strong>
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
