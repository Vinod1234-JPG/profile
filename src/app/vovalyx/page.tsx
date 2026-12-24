/* eslint-disable @next/next/no-html-link-for-pages -- the home page is static HTML (public/home.html), so <Link> cannot open it */
import type { Metadata } from "next";
import { Instrument_Serif, Urbanist } from "next/font/google";
import { LitText } from "@/components/vovalyx/LitText";
import { Solutions } from "@/components/vovalyx/Solutions";
import {
  VOVALYX_LINKS,
  culture,
  founders,
  me,
  pillars,
  process,
  products,
  services,
  stats,
} from "@/data/vovalyx";
import "./vovalyx.css";

const urbanist = Urbanist({ subsets: ["latin"], variable: "--font-urbanist" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument",
});

export const metadata: Metadata = {
  title: "Vovalyx — Vinod Patel, Co-Founder",
  description:
    "Vinod Patel is CPO & QA Lead and one of six co-founders of Vovalyx, an independent technology studio from Mysuru, India.",
};

function Out({
  href,
  className,
  label,
  children,
}: {
  href: string;
  className?: string;
  label?: string;
  children: React.ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>
      {children}&nbsp;↗
    </a>
  );
}

export default function VovalyxPage() {
  return (
    <div className={`vx ${urbanist.variable} ${instrument.variable}`}>
      <nav aria-label="Main">
        <a className="logo" href="/">Vinod Patel</a>
        <div>
          <a className="x" href="/">Home</a>
          <a href="/#about">About</a>
          <a className="x" href="/#skills">Skills</a>
          <a href="/#work">Work</a>
          <a className="x" href="/#play">Play</a>
          <a className="on" href="/vovalyx" aria-current="page">Vovalyx</a>
          <a href="/#contact">Contact</a>
        </div>
      </nav>

      <main>
        <section className="hero">
          <div className="w">
            <h1>VOVALYX</h1>
            <p className="tag">ENGINEER YOUR <em>VISION.</em></p>
            <div className="two">
              <div>
                <LitText>
                  {"Vovalyx is an independent technology studio based in India, building everywhere. We're a team of six building custom software, products and systems around the way a business actually works — not the other way around."}
                </LitText>
                <div className="btns">
                  <Out href={VOVALYX_LINKS.site} className="btn hot">Visit vovalyx.in</Out>
                  <Out href={VOVALYX_LINKS.contact} className="btn">Start a project</Out>
                </div>
              </div>
              <div>
                <h3>Why we <em>started</em></h3>
                <p className="dim" style={{ marginTop: 14 }}>
                  Off-the-shelf software makes you change how you work. We think it
                  should be the other way around. Vovalyx turns the complex, manual
                  and disconnected parts of an operation into clear systems people
                  want to use.
                </p>
              </div>
            </div>
            <dl className="stats">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt>{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="co-founder">
          <div className="w">
            <div className="two">
              <h2>Co-founder</h2>
              <p className="dim">
                I&apos;m one of{" "}
                <a href={VOVALYX_LINKS.site} target="_blank" rel="noopener noreferrer" style={{ color: "var(--ink)", fontWeight: 700, textDecoration: "underline" }}>
                  six co-founders of Vovalyx
                </a>{" "}
                — an independent technology studio from Mysuru building custom
                software, products and systems around the way institutions and
                businesses actually work. Everyone on the founding team codes. Our
                platforms run in production every day.
              </p>
            </div>
            <div className="three">
              {pillars.map((pillar) => (
                <div key={pillar.tag}>
                  <h3>{pillar.tag} <em>{pillar.title}</em></h3>
                  <p>{pillar.description}</p>
                </div>
              ))}
            </div>

            <h3 className="big" style={{ marginTop: "clamp(56px,8vw,110px)" }}>
              The founding <em>team</em>
            </h3>
            <p className="dim" style={{ marginTop: 12 }}>
              Six people, one standard. Everyone on the founding team writes code.
            </p>
            <div className="cards">
              {founders.map((founder) => {
                const isMe = founder.name === me.name;
                return (
                  <article key={founder.id} className={isMe ? "card me" : "card"}>
                    <div className="t">
                      <span>{founder.initials}</span>
                      <span>{founder.id}</span>
                    </div>
                    <h3>{founder.name}</h3>
                    <b>{founder.role}</b>
                    <p>{founder.bio}</p>
                    {isMe ? (
                      <span className="here">You are here <i /></span>
                    ) : (
                      <Out href={founder.link} label={`${founder.linkLabel}: ${founder.name}`}>
                        {founder.linkLabel}
                      </Out>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="what-we-build">
          <div className="w">
            <h2>What we build</h2>
            <div className="rows">
              {services.map((service) => (
                <div key={service.id}>
                  <span className="n">{service.id}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              ))}
            </div>
            <h3 className="big" style={{ marginTop: "clamp(56px,8vw,110px)" }}>
              How we <em>work</em>
            </h3>
            <div className="three steps">
              {process.map((step) => (
                <div key={step.id}>
                  <span>{step.id}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="products">
          <div className="w">
            <h2>Shipped products</h2>
            <div className="cards">
              {products.map((product) => (
                <article key={product.title} className="card">
                  <h3>{product.title}</h3>
                  <b>{product.category}</b>
                  <p>{product.description}</p>
                  {product.link && (
                    <Out href={product.link} label={`Open ${product.title}`}>Open {product.title}</Out>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="solutions">
          <div className="w">
            <h2>Software we&apos;ve built</h2>
            <p className="dim" style={{ marginTop: 20, maxWidth: "68ch" }}>
              <strong style={{ color: "var(--ink)" }}>
                16 Types of business software delivered with Vovalyx.
              </strong>{" "}
              Beyond the products above, the Vovalyx team has designed and shipped
              software across almost every kind of business system — built around
              how each client actually works. Client names stay confidential.
            </p>
            <Solutions />
            <div className="cta">
              <h3 className="big">Need one of these — <em>or something new?</em></h3>
              <Out href={VOVALYX_LINKS.contact} className="btn hot">Start a project</Out>
            </div>
          </div>
        </section>

        <section id="open-roles">
          <div className="w">
            <div className="hire">
              <div className="cta">
                <div>
                  <h3 className="big">Vovalyx is <em>hiring.</em></h3>
                  <b>Open roles — remote across India.</b>
                  <p>
                    Engineering, design and internships — remote across India. Work
                    directly with the founders and ship to production. No whiteboard
                    puzzles.
                  </p>
                </div>
                <Out href={VOVALYX_LINKS.careers} className="btn">See open roles</Out>
              </div>
              <div className="three">
                {culture.map((item) => (
                  <div key={item.id}>
                    <span>{item.id}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="w">
          <div>
            <b>Vinod Patel</b>
            {me.role}, Vovalyx
            <a href={`mailto:${me.email}`}>{me.email}</a>
          </div>
          <div>
            <b>Studio</b>
            <Out href={VOVALYX_LINKS.site}>vovalyx.in</Out>
            <Out href={VOVALYX_LINKS.contact}>Start a project</Out>
            <Out href={VOVALYX_LINKS.careers}>Open roles</Out>
          </div>
          <span>© {new Date().getFullYear()} Vinod Patel</span>
        </div>
      </footer>
    </div>
  );
}
