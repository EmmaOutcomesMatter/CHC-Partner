import { useState, useEffect } from "react";

/* ────────────────────────────────────────────────────────────
   CHC+ PARTNERSHIP INVITATION
   Third piece of the CHC+ introduction suite.
   Designed to be read after — or instead of — the CHC analysis
   and the "What is CHC+" pages. Compact primer up top for
   readers landing here cold.
   ──────────────────────────────────────────────────────────── */

const C = {
  navy:        "#1B2A4A",
  navyDeep:    "#0F1B35",
  navySoft:    "#2D3E5C",
  // Green-forward palette aligned with chc.plus
  green:       "#35B37A",   // vibrant chc.plus green
  greenDeep:   "#228B5A",   // darker variant
  greenLight:  "#C3E88D",   // pale lime accent
  greenSurface:"#E8F6EB",   // very pale green tint for cards/boxes
  // Retained for secondary accents
  teal:        "#2A9D8F",
  tealDark:    "#1F7A70",
  tealLight:   "#E8F5F3",
  tealBright:  "#34BFAE",
  coral:       "#E76F51",
  coralSoft:   "#F4A58C",
  coralLight:  "#FCEDE7",
  gold:        "#E9B949",
  cream:       "#F7F5F0",
  bg:          "#F0F5F4",
  white:       "#FFFFFF",
  slate:       "#4A5568",
  slateSoft:   "#6B7A8F",
  border:      "#D8E1DF",
};

const F_HEAD = "'Dosis', sans-serif";
const F_BODY = "'Dosis', 'DM Sans', sans-serif";

const maxW = 1040;

/* ──────────────────────────────────────────────
   SHARED UI PRIMITIVES
   ────────────────────────────────────────────── */

function Section({ id, bg = C.bg, textColor = C.navy, children, pad = "80px 0", className = "chcp-section-pad" }) {
  return (
    <section id={id} className={className} style={{ background: bg, color: textColor, padding: pad }}>
      <div style={{ maxWidth: maxW, margin: "0 auto", padding: "0 24px" }}>
        {children}
      </div>
    </section>
  );
}

function Kicker({ number, label, color = C.green }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 24 }}>
      <div className="chcp-kicker-bubble" style={{
        width: 52, height: 52, borderRadius: "50%",
        background: color, color: C.white,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: F_HEAD, fontWeight: 800, fontSize: 20,
        flexShrink: 0,
      }}>
        {number}
      </div>
      <div style={{
        fontFamily: F_HEAD, fontSize: 14, fontWeight: 700,
        letterSpacing: "0.22em", textTransform: "uppercase",
        color: color,
      }}>
        {label}
      </div>
    </div>
  );
}

function H2({ children, color = C.navy }) {
  return (
    <h2 className="chcp-h2" style={{
      fontFamily: F_HEAD,
      fontSize: "clamp(2.4rem, 4.2vw, 3.4rem)",
      fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.02em",
      margin: "0 0 24px 0", color,
    }}>
      {children}
    </h2>
  );
}

function Lead({ children, color }) {
  return (
    <p className="chcp-lead" style={{
      fontFamily: F_BODY, fontSize: "1.35rem", lineHeight: 1.6,
      fontWeight: 400, margin: 0, maxWidth: 760,
      color: color || C.slate,
    }}>
      {children}
    </p>
  );
}

/* ──────────────────────────────────────────────
   HERO
   ────────────────────────────────────────────── */

function Hero() {
  return (
    <section className="chcp-hero" style={{
      background: `linear-gradient(135deg, ${C.green} 0%, ${C.greenDeep} 100%)`,
      color: C.white,
      padding: "120px 0 96px 0",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* soft accents */}
      <div style={{
        position: "absolute", top: -80, right: -80, width: 360, height: 360,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${C.greenLight}33 0%, transparent 70%)`,
      }} />
      <div style={{
        position: "absolute", bottom: -120, left: -60, width: 300, height: 300,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${C.white}18 0%, transparent 70%)`,
      }} />

      <div style={{ maxWidth: maxW, margin: "0 auto", padding: "0 24px", position: "relative" }}>
        <div style={{
          display: "inline-block",
          fontFamily: F_HEAD, fontSize: 13, fontWeight: 700,
          letterSpacing: "0.24em", textTransform: "uppercase",
          color: C.white,
          padding: "10px 16px",
          border: `1px solid ${C.white}66`,
          borderRadius: 4,
          marginBottom: 32,
        }}>
          Part 3 — For consulting partners
        </div>

        <h1 className="chcp-h1" style={{
          fontFamily: F_HEAD,
          fontSize: "clamp(2.6rem, 6vw, 4.6rem)",
          fontWeight: 700, lineHeight: 1.02, letterSpacing: "-0.03em",
          margin: "0 0 28px 0",
          maxWidth: 920,
        }}>
          Help us bring <span style={{ color: C.greenLight }}>CHC+ Innovations™</span> to every local authority in England.
        </h1>

        <p className="chcp-hero-sub" style={{
          fontFamily: F_BODY, fontSize: "1.5rem", lineHeight: 1.55,
          fontWeight: 400, margin: "0 0 40px 0", maxWidth: 720,
          color: "#EFFBF3",
        }}>
          We are building a small, trusted network of consulting partners to scale CHC+ alongside us. Two routes. One shared ambition: fairer, faster, more defensible CHC decisions across the country.
        </p>

        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <a href="#options" className="chcp-hero-cta" style={{
            fontFamily: F_HEAD, fontSize: 16, fontWeight: 700,
            letterSpacing: "0.04em",
            padding: "16px 28px", borderRadius: 4,
            background: C.white, color: C.greenDeep,
            textDecoration: "none",
          }}>
            See the two partnership routes →
          </a>
          <a href="#contact" className="chcp-hero-cta" style={{
            fontFamily: F_HEAD, fontSize: 16, fontWeight: 700,
            letterSpacing: "0.04em",
            padding: "16px 28px", borderRadius: 4,
            background: "transparent", color: C.white,
            border: `1px solid ${C.white}88`,
            textDecoration: "none",
          }}>
            Start a conversation
          </a>
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   PRIMER — for people who haven't read the others
   ────────────────────────────────────────────── */

function Primer() {
  const blocks = [
    {
      tag: "The gap",
      title: "CHC is under serious strain",
      body: "NHS Continuing Healthcare is marked by long-standing variation in eligibility decisions, growing appeal volumes, and unsustainable process drag on assessors. Families, assessors and ICB colleagues are all feeling it.",
    },
    {
      tag: "The model",
      title: "CHC+ Innovations™ is a practical improvement model",
      body: "A specification, an AI component, a service wrapper and a structured implementation approach. Built with the sector to strengthen practice — not replace it. Professional judgement remains at the centre.",
    },
    {
      tag: "The proof",
      title: "Live with Ealing, growing from there",
      body: "Ealing is our anchor site, with pilots underway in Stoke, Buckinghamshire and soon Coventry, and a strong pipeline of interest forming. The model is packaged, priced at £24,999 per local authority per year currently, and ready to deploy in other areas. What we need now is reach.",
    },
  ];

  return (
    <Section id="primer" bg={C.white} pad="88px 0">
      <div style={{ marginBottom: 40 }}>
        <div style={{
          fontFamily: F_HEAD, fontSize: 14, fontWeight: 700,
          letterSpacing: "0.24em", textTransform: "uppercase",
          color: C.green, marginBottom: 16,
        }}>
          In case you've landed here first
        </div>
        <H2>The short version</H2>
        <p className="chcp-lead" style={{
          fontFamily: F_BODY, fontSize: "1.35rem", lineHeight: 1.6,
          fontWeight: 400, margin: 0, maxWidth: 760, color: C.slate,
        }}>
          A quick orientation. If you've read{' '}
          <a className="chcp-inline-link" href="https://chc-gap.vercel.app/" target="_blank" rel="noopener noreferrer" style={{ color: C.greenDeep }}>
            the CHC analysis
          </a>{' '}
          and the{' '}
          <a className="chcp-inline-link" href="https://chc-introduction.vercel.app/" target="_blank" rel="noopener noreferrer" style={{ color: C.greenDeep }}>
            What is CHC+
          </a>{' '}
          pages, skip ahead to the partnership routes.
        </p>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: 18,
      }}>
        {blocks.map((b, i) => (
          <div key={i} className="chcp-primer-card" style={{
            background: C.cream,
            border: `1px solid ${C.border}`,
            borderTop: `3px solid ${C.green}`,
            padding: "30px 28px",
            borderRadius: 2,
          }}>
            <div style={{
              fontFamily: F_HEAD, fontSize: 12, fontWeight: 700,
              letterSpacing: "0.2em", textTransform: "uppercase",
              color: C.green, marginBottom: 14,
            }}>
              {b.tag}
            </div>
            <div style={{
              fontFamily: F_HEAD, fontSize: 21, fontWeight: 700,
              lineHeight: 1.25, color: C.navy, marginBottom: 12,
            }}>
              {b.title}
            </div>
            <div style={{
              fontFamily: F_BODY, fontSize: 16.5, lineHeight: 1.6,
              color: C.slate,
            }}>
              {b.body}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ──────────────────────────────────────────────
   MOMENTUM — stats row mirroring chc.plus layout
   ────────────────────────────────────────────── */

function Momentum() {
  const stats = [
    { big: "80%+", title: "Reduction in drafting time", sub: "From around 4 hours to around 30 minutes" },
    { big: "Zero", title: "Rejected checklists in pilot", sub: "Down from 1 in 10 before CHC+ Innovations™" },
    { big: "4", title: "Local authorities live or in pilot", sub: "Ealing, Stoke, Buckinghamshire, Coventry" },
    { big: "148", title: "Still to reach", sub: "Upper-tier local authorities across England" },
  ];

  return (
    <Section id="momentum" bg={C.white} pad="40px 0 88px 0" className="chcp-momentum-pad">
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: 18,
      }}>
        {stats.map((s, i) => (
          <div key={i} className="chcp-stat-card" style={{
            background: C.white,
            border: `1px solid ${C.border}`,
            borderTop: `3px solid ${C.green}`,
            padding: "32px 28px",
            borderRadius: 2,
          }}>
            <div className="chcp-stats-big" style={{
              fontFamily: F_HEAD, fontSize: 56, fontWeight: 800,
              lineHeight: 1, color: C.navy, marginBottom: 18,
              letterSpacing: "-0.03em",
            }}>
              {s.big}
            </div>
            <div style={{
              fontFamily: F_HEAD, fontSize: 17, fontWeight: 700,
              lineHeight: 1.25, color: C.navy, marginBottom: 8,
            }}>
              {s.title}
            </div>
            <div style={{
              fontFamily: F_BODY, fontSize: 14.5, lineHeight: 1.55,
              color: C.slate,
            }}>
              {s.sub}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ──────────────────────────────────────────────
   WHY PARTNERS
   ────────────────────────────────────────────── */

/* ──────────────────────────────────────────────
   THE WIDER PICTURE — company-level credibility
   Unnumbered by design: this is context, not a step.
   ────────────────────────────────────────────── */

function WiderPicture() {
  const items = [
    {
      title: "Plus Innovations™ family",
      body: "CHC+ Innovations™ sits inside a wider improvement suite. EHCP+ Innovations™ is already live with local authorities. Quality+, CCC+ and DST+ are in development. Partners grow with the suite.",
    },
    {
      title: "Built with practitioners",
      body: "Every Plus Innovations™ product is co-designed with frontline teams — social workers, CHC leads, SEND caseworkers, service managers. We work from practice out, not platform in.",
    },
    {
      title: "LGAi community",
      body: "We co-founded LGAi — a 400+ member practitioner network exploring AI in local government services. It's where the real conversations about what's needed happen.",
    },
    {
      title: "Recognised across the sector",
      body: "Shortlisted across 30+ UK sector awards for innovation, health and care, digital impact and public-private partnership.",
    },
  ];

  return (
    <Section id="wider" bg={C.white}>
      <div style={{
        fontFamily: F_HEAD, fontSize: 14, fontWeight: 700,
        letterSpacing: "0.22em", textTransform: "uppercase",
        color: C.green, marginBottom: 18,
      }}>
        Beyond CHC+ Innovations™
      </div>
      <H2>You'd be partnering with more than one product.</H2>
      <Lead>
        Outcomes Matter is an AI-first consultancy building a long-term improvement suite across local government people services. Breadth, sector credibility and a live practitioner network — partners grow alongside all of it.
      </Lead>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: 18,
        marginTop: 40,
      }}>
        {items.map((x, i) => (
          <div key={i} className="chcp-wider-card" style={{
            background: C.cream,
            border: `1px solid ${C.border}`,
            borderLeft: `4px solid ${C.green}`,
            padding: "28px 26px",
            borderRadius: 2,
          }}>
            <div style={{
              fontFamily: F_HEAD, fontSize: 19, fontWeight: 700,
              color: C.navy, lineHeight: 1.25, marginBottom: 12,
            }}>
              {x.title}
            </div>
            <div style={{
              fontFamily: F_BODY, fontSize: 15.5, lineHeight: 1.6,
              color: C.slate,
            }}>
              {x.body}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function WhyPartners() {
  return (
    <Section id="why" bg={C.white} pad="88px 0">
      <Kicker number="1" label="Why partners" />
      <H2>We can't reach every local authority alone.</H2>
      <div className="chcp-why-grid" style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 48, marginTop: 24 }}>
        <div>
          <Lead>
            There are 152 upper-tier local authorities in England. Every one of them has a CHC function under pressure. We have a proven model, a technology partner in HGS UK, and live sites underway. What we don't have is the outreach capacity to have a credible conversation in every patch of the country.
          </Lead>
          <p style={{
            fontFamily: F_BODY, fontSize: "1.2rem", lineHeight: 1.65,
            fontWeight: 400, marginTop: 24, maxWidth: 620, color: C.slate,
          }}>
            That is where good consulting partners come in. Firms who already have trusted relationships with Directors of Adult Social Care, Heads of Commissioning and CHC leads. Firms who understand the system, respect the operating pressure, and can help us scale thoughtfully.
          </p>
        </div>
        <div className="chcp-why-right-card" style={{
          background: C.cream,
          border: `1px solid ${C.border}`,
          padding: 32,
          borderRadius: 2,
        }}>
          <div style={{
            fontFamily: F_HEAD, fontSize: 12, fontWeight: 700,
            letterSpacing: "0.2em", textTransform: "uppercase",
            color: C.coral, marginBottom: 16,
          }}>
            What we're looking for
          </div>
          <ul style={{
            fontFamily: F_BODY, fontSize: 17, lineHeight: 1.65,
            color: C.navy, margin: 0, padding: "0 0 0 20px",
          }}>
            <li style={{ marginBottom: 12 }}>Existing relationships in adult social care or health</li>
            <li style={{ marginBottom: 12 }}>A reputation for doing careful, credible work</li>
            <li style={{ marginBottom: 12 }}>An interest in long-term outcomes</li>
            <li>Willingness to work inside our model</li>
          </ul>
        </div>
      </div>
    </Section>
  );
}

/* ──────────────────────────────────────────────
   TWO PARTNERSHIP OPTIONS
   ────────────────────────────────────────────── */

function PartnershipOptions() {
  const [active, setActive] = useState("referral");

  const opts = {
    referral: {
      tag: "Option A",
      title: "Referral partner",
      tagline: "Warm introductions, light lift, commission.",
      headline: "10% of licence fee",
      headlineSub: "approximately £2,500 per local authority that you introduce and becomes a customer",
      lift: "Low",
      commitment: "A conversation, an introduction, a light hand-off",
      goodFor: "Firms already in regular contact with DASSs, ADs, Heads of Commissioning or CHC leads — who want to open the door to something genuinely useful without taking on delivery.",
      whatYouDo: [
        "Identify local authorities in your network where CHC is a live issue",
        "Make a warm introduction to the right senior lead",
        "Hand over to us for the demo, scoping and commercials",
        "Stay looped in — we keep you informed, you keep the relationship warm",
      ],
      whatYouGet: [
        "10% of the licence fee (currently £24,999 per LA) for any introduction that converts",
        "Access to our materials, case studies and roadmap for credible conversations",
        "Co-branding on joint outreach where it helps",
        "First look at new Plus Innovations products as they come through",
      ],
    },
    codelivery: {
      tag: "Option B",
      title: "Co-delivery partner",
      tagline: "Trained to deliver parts of the programme. Share in delivery revenue.",
      headline: "Share of delivery revenue",
      headlineSub: "based on scope — commercials agreed per engagement, grounded in day rates",
      lift: "Higher — but more opportunity",
      commitment: "Team members trained on the CHC+ Innovations™ model, co-delivery alongside us, shared quality bar",
      goodFor: "Firms with the capacity and appetite to build CHC+ Innovations™ into their own delivery offer — growing with us as demand scales, rather than handing every client back.",
      whatYouDo: [
        "Nominate consultants to be trained on the CHC+ Innovations™ model and approach",
        "Work alongside us (and HGS where relevant) on the implementation",
        "Hold parts of the service wrapper — coaching, huddles, impact evidence",
        "Protect the model's integrity while adding your own delivery strength",
      ],
      whatYouGet: [
        "Share of delivery revenue on engagements you co-deliver",
        "Full training on the CHC+ Innovations™ model, tools, and evidence framework",
        "A defined, credible AI-supported offer to take into your own client conversations",
      ],
    },
  };

  const active_opt = opts[active];

  const TabBtn = ({ k, label }) => (
    <button
      onClick={() => setActive(k)}
      className="chcp-tab-btn"
      style={{
        fontFamily: F_HEAD, fontSize: 16, fontWeight: 700,
        letterSpacing: "0.04em",
        padding: "16px 26px",
        border: "none", cursor: "pointer",
        background: active === k ? C.navy : C.white,
        color: active === k ? C.white : C.navy,
        borderBottom: active === k ? `3px solid ${C.green}` : `3px solid ${C.border}`,
        flex: 1,
        transition: "all 0.2s",
      }}
    >
      {label}
    </button>
  );

  return (
    <Section id="options" bg={C.navy} textColor={C.white} pad="88px 0">
      <Kicker number="2" label="Two ways to partner" color={C.greenLight} />
      <H2 color={C.white}>Two routes. Both provide impact and revenue.</H2>
      <p style={{
        fontFamily: F_BODY, fontSize: "1.35rem", lineHeight: 1.6,
        fontWeight: 400, margin: "0 0 40px 0", maxWidth: 760,
        color: "#CFD7E0",
      }}>
        We've kept this simple on purpose. You can help us scale by opening doors — or by rolling up your sleeves and delivering with us.
      </p>

      {/* Tabs */}
      <div style={{
        display: "flex", gap: 0, marginBottom: 0,
        background: C.white, borderRadius: 2,
        overflow: "hidden",
      }}>
        <TabBtn k="referral" label="A · Referral partner" />
        <TabBtn k="codelivery" label="B · Co-delivery partner" />
      </div>

      {/* Panel */}
      <div className="chcp-options-panel-inner" style={{
        background: C.white, color: C.navy,
        padding: "40px 36px",
        borderRadius: "0 0 2px 2px",
      }}>
        <div className="chcp-options-panel-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, marginBottom: 32 }}>
          <div>
            <div style={{
              fontFamily: F_HEAD, fontSize: 12, fontWeight: 700,
              letterSpacing: "0.22em", textTransform: "uppercase",
              color: C.green, marginBottom: 12,
            }}>
              {active_opt.tag}
            </div>
            <div className="chcp-option-title" style={{
              fontFamily: F_HEAD, fontSize: 36, fontWeight: 700,
              lineHeight: 1.1, color: C.navy, marginBottom: 14,
              letterSpacing: "-0.02em",
            }}>
              {active_opt.title}
            </div>
            <div style={{
              fontFamily: F_BODY, fontSize: 19, lineHeight: 1.5,
              color: C.slate, marginBottom: 22,
            }}>
              {active_opt.tagline}
            </div>

            <div style={{
              background: C.greenSurface,
              borderLeft: `4px solid ${C.green}`,
              padding: "22px 22px",
              marginBottom: 22,
            }}>
              <div style={{
                fontFamily: F_HEAD, fontSize: 12, fontWeight: 700,
                letterSpacing: "0.2em", textTransform: "uppercase",
                color: C.greenDeep, marginBottom: 8,
              }}>
                Commercial shape
              </div>
              <div style={{
                fontFamily: F_HEAD, fontSize: 22, fontWeight: 700,
                color: C.navy, lineHeight: 1.2, marginBottom: 8,
              }}>
                {active_opt.headline}
              </div>
              <div style={{
                fontFamily: F_BODY, fontSize: 15.5, lineHeight: 1.55,
                color: C.slate,
              }}>
                {active_opt.headlineSub}
              </div>
            </div>

            <div className="chcp-options-lift-row" style={{ display: "flex", gap: 24, marginBottom: 22 }}>
              <div>
                <div style={{ fontFamily: F_HEAD, fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: C.slateSoft, marginBottom: 6 }}>Lift</div>
                <div style={{ fontFamily: F_HEAD, fontSize: 17, fontWeight: 700, color: C.navy }}>{active_opt.lift}</div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: F_HEAD, fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: C.slateSoft, marginBottom: 6 }}>Commitment</div>
                <div style={{ fontFamily: F_BODY, fontSize: 15.5, lineHeight: 1.55, color: C.navy }}>{active_opt.commitment}</div>
              </div>
            </div>

            <div style={{
              fontFamily: F_BODY, fontSize: 16.5, lineHeight: 1.65,
              color: C.slate, fontStyle: "italic",
              borderTop: `1px solid ${C.border}`,
              paddingTop: 20,
            }}>
              <strong style={{ fontStyle: "normal", color: C.navy }}>Good fit for: </strong>
              {active_opt.goodFor}
            </div>
          </div>

          <div>
            <div style={{
              fontFamily: F_HEAD, fontSize: 13, fontWeight: 700,
              letterSpacing: "0.22em", textTransform: "uppercase",
              color: C.coral, marginBottom: 16,
            }}>
              What you do
            </div>
            <ul style={{
              fontFamily: F_BODY, fontSize: 17, lineHeight: 1.6,
              color: C.navy, margin: "0 0 32px 0", padding: "0 0 0 20px",
            }}>
              {active_opt.whatYouDo.map((x, i) => (
                <li key={i} style={{ marginBottom: 12 }}>{x}</li>
              ))}
            </ul>

            <div style={{
              fontFamily: F_HEAD, fontSize: 13, fontWeight: 700,
              letterSpacing: "0.22em", textTransform: "uppercase",
              color: C.green, marginBottom: 16,
            }}>
              What you get
            </div>
            <ul style={{
              fontFamily: F_BODY, fontSize: 17, lineHeight: 1.6,
              color: C.navy, margin: 0, padding: "0 0 0 20px",
            }}>
              {active_opt.whatYouGet.map((x, i) => (
                <li key={i} style={{ marginBottom: 12 }}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ──────────────────────────────────────────────
   PRINCIPLES
   ────────────────────────────────────────────── */

function Principles() {
  const items = [
    {
      title: "Small network, not a large reseller programme.",
      body: "We'd rather have a handful of partners who do this really well than a long list of logos. Every partner we work with represents the model, so we're deliberate about who joins.",
    },
    {
      title: "Built with, not sold at.",
      body: "CHC+ Innovations™ has been built with local authorities and health colleagues from the start. Partners need to hold that posture — strengths-based, practical, respectful of operating pressure.",
    },
    {
      title: "Professional judgement stays central.",
      body: "The AI supports structure, drafting and consistency. It never makes eligibility decisions. Any partner conversation must reinforce that.",
    },
    {
      title: "Commercial realism, not hype.",
      body: "We talk to councils about what CHC+ Innovations™ does — and what it doesn't. We don't oversell.",
    },
  ];

  return (
    <Section id="principles" bg={C.white} pad="88px 0">
      <Kicker number="3" label="How we partner" color={C.coral} />
      <H2>Four principles we hold firm on.</H2>
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: 22, marginTop: 36,
      }}>
        {items.map((it, i) => (
          <div key={i} className="chcp-principle-card" style={{
            background: C.cream,
            border: `1px solid ${C.border}`,
            borderLeft: `4px solid ${C.coral}`,
            padding: "30px 28px",
            borderRadius: 2,
          }}>
            <div style={{
              fontFamily: F_HEAD, fontSize: 38, fontWeight: 800,
              color: C.coral, lineHeight: 1, marginBottom: 16,
              letterSpacing: "-0.02em",
            }}>
              0{i + 1}
            </div>
            <div style={{
              fontFamily: F_HEAD, fontSize: 22, fontWeight: 700,
              color: C.navy, lineHeight: 1.25, marginBottom: 12,
            }}>
              {it.title}
            </div>
            <div style={{
              fontFamily: F_BODY, fontSize: 16.5, lineHeight: 1.65,
              color: C.slate,
            }}>
              {it.body}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ──────────────────────────────────────────────
   NEXT STEPS
   ────────────────────────────────────────────── */

function NextSteps() {
  const steps = [
    { n: "01", t: "A proper conversation", b: "30 minutes. We walk through the model, you tell us about you, we explore which route fits." },
    { n: "02", t: "A short alignment note", b: "We set out the scope in writing. Which LAs are suggested for early discussions, which route we're working on, what each side is committing to." },
    { n: "03", t: "Introductions or training", b: "For referral partners — warm intros begin. For co-delivery — team onboarding and the first joint engagement." },
  ];

  return (
    <Section id="next" bg={C.white} pad="88px 0">
      <Kicker number="4" label="Next steps" />
      <H2>A simple, three-step way in.</H2>
      <Lead>
        We don't want long processes. We want to work out quickly whether this is a fit — for both of us.
      </Lead>

      <div style={{
        display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: 16, marginTop: 40,
      }}>
        {steps.map((s, i) => (
          <div key={i} className="chcp-nextstep-card" style={{
            background: C.cream,
            borderTop: `3px solid ${C.green}`,
            padding: "28px 24px",
            borderRadius: 2,
            border: `1px solid ${C.border}`,
          }}>
            <div style={{
              fontFamily: F_HEAD, fontSize: 15, fontWeight: 800,
              letterSpacing: "0.18em", color: C.green, marginBottom: 12,
            }}>
              {s.n}
            </div>
            <div style={{
              fontFamily: F_HEAD, fontSize: 19, fontWeight: 700,
              color: C.navy, lineHeight: 1.25, marginBottom: 10,
            }}>
              {s.t}
            </div>
            <div style={{
              fontFamily: F_BODY, fontSize: 15.5, lineHeight: 1.6,
              color: C.slate,
            }}>
              {s.b}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ──────────────────────────────────────────────
   CONTACT / CLOSING
   ────────────────────────────────────────────── */

function Contact() {
  return (
    <section id="contact" className="chcp-section-pad" style={{
      background: `linear-gradient(135deg, ${C.navy} 0%, ${C.navyDeep} 100%)`,
      color: C.white,
      padding: "96px 0",
    }}>
      <div style={{ maxWidth: maxW, margin: "0 auto", padding: "0 24px" }}>
        <div style={{
          fontFamily: F_HEAD, fontSize: 13, fontWeight: 700,
          letterSpacing: "0.24em", textTransform: "uppercase",
          color: C.greenLight, marginBottom: 24,
        }}>
          Start a conversation
        </div>
        <h2 className="chcp-h2" style={{
          fontFamily: F_HEAD,
          fontSize: "clamp(2.3rem, 4.6vw, 3.4rem)",
          fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.02em",
          margin: "0 0 26px 0", maxWidth: 840,
        }}>
          If any of this resonates, let's talk.
        </h2>
        <p className="chcp-lead" style={{
          fontFamily: F_BODY, fontSize: "1.35rem", lineHeight: 1.6,
          fontWeight: 400, margin: "0 0 44px 0", maxWidth: 720,
          color: "#CFD7E0",
        }}>
          Have a read of the other two pieces in the suite if you haven't already —{' '}
          <a className="chcp-inline-link" href="https://chc-gap.vercel.app/" target="_blank" rel="noopener noreferrer" style={{ color: C.greenLight }}>
            the CHC analysis
          </a>{' '}
          and the{' '}
          <a className="chcp-inline-link" href="https://chc-introduction.vercel.app/" target="_blank" rel="noopener noreferrer" style={{ color: C.greenLight }}>
            What is CHC+ intro
          </a>. Then drop us a line.
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 20,
          marginBottom: 44,
        }}>
          <div className="chcp-contact-card" style={{
            background: "rgba(255,255,255,0.05)",
            border: `1px solid ${C.white}22`,
            padding: "28px",
            borderRadius: 2,
          }}>
            <div style={{ fontFamily: F_HEAD, fontSize: 12, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: C.greenLight, marginBottom: 12 }}>Email</div>
            <a href="mailto:emma@outcomesmatter.co.uk" className="chcp-contact-link" style={{ fontFamily: F_HEAD, fontSize: 21, fontWeight: 700, color: C.white, textDecoration: "none", wordBreak: "break-word" }}>
              emma@outcomesmatter.co.uk
            </a>
          </div>
          <div className="chcp-contact-card" style={{
            background: "rgba(255,255,255,0.05)",
            border: `1px solid ${C.white}22`,
            padding: "28px",
            borderRadius: 2,
          }}>
            <div style={{ fontFamily: F_HEAD, fontSize: 12, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: C.greenLight, marginBottom: 12 }}>Public site</div>
            <a href="https://www.chc.plus" className="chcp-contact-link" style={{ fontFamily: F_HEAD, fontSize: 21, fontWeight: 700, color: C.white, textDecoration: "none" }}>
              www.chc.plus
            </a>
          </div>
        </div>

        <div style={{
          borderTop: `1px solid ${C.white}22`,
          paddingTop: 32,
          fontFamily: F_BODY, fontSize: 14, lineHeight: 1.65,
          color: "#8F9BAE",
        }}>
          <div style={{
            fontFamily: F_HEAD, fontSize: 15, fontWeight: 700,
            color: C.white, marginBottom: 6,
            letterSpacing: "0.01em",
          }}>
            Emma Ockelford
          </div>
          <div style={{
            fontFamily: F_BODY, fontSize: 14, lineHeight: 1.55,
            color: "#CFD7E0", marginBottom: 28,
          }}>
            Founder & CEO, Outcomes Matter Consulting
          </div>
          © Outcomes Matter Consulting Ltd 2026. Plus Innovations™ and CHC+ Innovations™ are trademarks of Outcomes Matter Consulting Ltd. Company No. 11653655. <br />
          This page is a private partnership invitation and is not intended for wider distribution.
        </div>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────
   NAV
   ────────────────────────────────────────────── */

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  const items = [
    { id: "why", label: "Why partners" },
    { id: "options", label: "The two routes" },
    { id: "principles", label: "How we partner" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
      background: scrolled ? "rgba(34, 139, 90, 0.96)" : "transparent",
      backdropFilter: scrolled ? "blur(10px)" : "none",
      borderBottom: scrolled ? `1px solid ${C.white}22` : "none",
      transition: "all 0.3s",
    }}>
      <div style={{
        maxWidth: maxW, margin: "0 auto", padding: "16px 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <a href="#top" style={{
          fontFamily: F_HEAD, fontSize: 20, fontWeight: 800,
          color: C.white, textDecoration: "none", letterSpacing: "-0.01em",
        }}>
          CHC<span style={{ color: C.greenLight }}>+ Innovations™</span> <span style={{ fontWeight: 400, color: "#EFFBF3", fontSize: 15, marginLeft: 6 }}>Partnerships</span>
        </a>
        <div className="chcp-nav-items" style={{ display: "flex", gap: 26 }}>
          {items.map(it => (
            <a key={it.id} href={`#${it.id}`} style={{
              fontFamily: F_HEAD, fontSize: 14, fontWeight: 600,
              color: "#EFFBF3", textDecoration: "none",
              letterSpacing: "0.02em",
            }}>
              {it.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

/* ──────────────────────────────────────────────
   ROOT
   ────────────────────────────────────────────── */

export default function CHCPlusPartnership() {
  useEffect(() => {
    if (!document.querySelector('link[href*="Dosis"]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Dosis:wght@400;500;600;700;800&display=swap";
      document.head.appendChild(link);
    }

    if (!document.querySelector('style[data-chcp-responsive]')) {
      const style = document.createElement("style");
      style.setAttribute("data-chcp-responsive", "true");
      style.textContent = `
        section[id] { scroll-margin-top: 84px; }

        a.chcp-inline-link {
          color: inherit;
          text-decoration: underline;
          text-decoration-thickness: 1px;
          text-underline-offset: 3px;
          text-decoration-color: currentColor;
          transition: opacity 0.15s;
        }
        a.chcp-inline-link:hover { opacity: 0.75; }

        @media (max-width: 900px) {
          .chcp-nav-items { display: none !important; }
          .chcp-why-grid {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }
          .chcp-options-panel-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
          .chcp-hero { padding: 104px 0 72px 0 !important; }
          .chcp-section-pad { padding: 64px 0 !important; }
          .chcp-stats-big { font-size: 48px !important; }
          .chcp-option-title { font-size: 30px !important; }
          .chcp-h2 { font-size: clamp(1.8rem, 5vw, 2.4rem) !important; }
          .chcp-lead { font-size: 1.2rem !important; }
          .chcp-hero-sub { font-size: 1.25rem !important; }
        }

        @media (max-width: 640px) {
          .chcp-hero { padding: 88px 0 56px 0 !important; }
          .chcp-section-pad { padding: 52px 0 !important; }
          .chcp-momentum-pad { padding: 28px 0 56px 0 !important; }
          .chcp-stats-big { font-size: 40px !important; }
          .chcp-option-title { font-size: 26px !important; }
          .chcp-h1 { font-size: 2.1rem !important; line-height: 1.08 !important; }
          .chcp-h2 { font-size: 1.7rem !important; }
          .chcp-hero-sub { font-size: 1.1rem !important; }
          .chcp-lead { font-size: 1.05rem !important; }
          .chcp-options-lift-row { flex-direction: column !important; gap: 14px !important; }
          .chcp-tab-btn { font-size: 13px !important; padding: 14px 14px !important; letter-spacing: 0.02em !important; }
          .chcp-options-panel-inner { padding: 28px 22px !important; }
          .chcp-kicker-bubble { width: 44px !important; height: 44px !important; font-size: 17px !important; }
          .chcp-contact-card { padding: 22px !important; }
          .chcp-contact-link { font-size: 18px !important; }
          .chcp-hero-cta {
            width: 100% !important;
            text-align: center !important;
          }
          .chcp-primer-card, .chcp-principle-card, .chcp-nextstep-card, .chcp-stat-card, .chcp-wider-card {
            padding: 26px 22px !important;
          }
          .chcp-why-right-card { padding: 26px 22px !important; }
        }
      `;
      document.head.appendChild(style);
    }

    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  return (
    <div id="top" style={{ background: C.white, fontFamily: F_BODY, color: C.navy }}>
      <Nav />
      <Hero />
      <Primer />
      <Momentum />
      <WiderPicture />
      <WhyPartners />
      <PartnershipOptions />
      <Principles />
      <NextSteps />
      <Contact />
    </div>
  );
}
