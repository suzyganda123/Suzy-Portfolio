import * as React from "react"
import {
  certs,
  coffee,
  courses,
  emailPromos,
  emailsHero,
  experience,
  guides,
  heroChips,
  hub,
  leadMagnets,
  licenses,
  nav,
  person,
  proof,
  servicesStrip,
  socialBoard,
  socialCards,
  socialFeed,
  tools,
  type Pic,
} from "@/content"
import "./folio.css"

// #region paper
/** FNV-1a: the same word always gets the same letters */
function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}
/** mulberry32, so layouts are stable between renders */
function rng(seed: number) {
  let a = seed | 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const KINDS = ["a", "box", "serif", "cond", "low"]
const WEIGHTS = [0.34, 0.2, 0.16, 0.16, 0.14]
type Letter = { ch: string; kind: string; rot: number; dy: number; size: number }
/** Cut-out letters for a word: a face per letter, a small tilt, lift and size change. No two neighbours share a face. */
function ransom(word: string, salt = "") {
  const r = rng(hash(word + salt))
  const out: Letter[] = []
  let prev = ""
  for (const ch of word) {
    if (ch === " ") {
      out.push({ ch, kind: "sp", rot: 0, dy: 0, size: 1 })
      prev = ""
      continue
    }
    let kind = prev
    for (let k = 0; k < 6 && kind === prev; k++) {
      let x = r()
      kind = KINDS[KINDS.length - 1]
      for (let i = 0; i < KINDS.length; i++) {
        if (x < WEIGHTS[i]) {
          kind = KINDS[i]
          break
        }
        x -= WEIGHTS[i]
      }
    }
    prev = kind
    out.push({ ch, kind, rot: Math.round((r() * 10 - 5) * 10) / 10, dy: Math.round((r() * 0.12 - 0.06) * 100) / 100, size: Math.round((0.88 + r() * 0.24) * 100) / 100 })
  }
  return out
}
/** A ragged paper edge as a clip-path polygon. */
function torn(seed: string, side: "top" | "bottom", n = 72, amp = 14) {
  const r = rng(hash(seed))
  const pts: string[] = []
  for (let i = 0; i <= n; i++) {
    const x = Math.round((i / n) * 10000) / 100
    const j = Math.round(r() * amp * 10) / 10
    pts.push(x + "% " + (side === "top" ? j + "px" : "calc(100% - " + j + "px)"))
  }
  return side === "top" ? "polygon(" + pts.join(",") + ",100% 100%,0% 100%)" : "polygon(0% 0%,100% 0%," + pts.reverse().join(",") + ")"
}
/** Tape strips: a band with nibbled ends */
function tapeClip(seed: string) {
  const r = rng(hash(seed))
  const l: string[] = []
  const rt: string[] = []
  for (let i = 0; i <= 6; i++) {
    const y = Math.round((i / 6) * 100)
    l.push(Math.round(r() * 5) + "% " + y + "%")
    rt.push(100 - Math.round(r() * 5) + "% " + (100 - y) + "%")
  }
  return "polygon(" + l.concat(rt).join(",") + ")"
}
// #endregion

function Img(p: { pic: Pic; className?: string; style?: React.CSSProperties; eager?: boolean; alt?: string }) {
  return (
    <img
      className={p.className}
      style={p.style}
      src={p.pic.src}
      alt={p.alt ?? p.pic.alt}
      width={p.pic.w}
      height={p.pic.h}
      loading={p.eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
    />
  )
}

/** Opens the full-size file in a new tab so small text stays readable. */
function Zoom(p: { pic: Pic; className?: string; imgClassName?: string; style?: React.CSSProperties }) {
  return (
    <a className={"jf-zoom " + (p.className ?? "")} style={p.style} href={p.pic.src} target="_blank" rel="noopener noreferrer" aria-label={"Open full size: " + p.pic.alt}>
      <Img pic={p.pic} className={p.imgClassName} />
    </a>
  )
}

function Ransom(p: { word: string; salt?: string; className?: string; decorative?: boolean }) {
  const letters = ransom(p.word, p.salt)
  const a11y = p.decorative ? { "aria-hidden": true as const } : { "aria-label": p.word, role: "img" }
  return (
    <span className={"jf-ransom " + (p.className ?? "")} {...a11y}>
      {letters.map((l, i) =>
        l.kind === "sp" ? (
          <span key={i} className="jf-sp" aria-hidden="true" />
        ) : (
          <span
            key={i}
            aria-hidden="true"
            className={"jf-rl jf-k-" + l.kind}
            style={{ transform: "translateY(" + l.dy + "em) rotate(" + l.rot + "deg)", fontSize: l.size + "em", ["--i" as string]: i } as React.CSSProperties}
          >
            {l.ch}
          </span>
        )
      )}
    </span>
  )
}

function Tape(p: { children: React.ReactNode; tilt?: number; className?: string }) {
  const label = String(p.children)
  return (
    <span className={"jf-tape " + (p.className ?? "")} style={{ clipPath: tapeClip(label), transform: "rotate(" + (p.tilt ?? -3) + "deg)" }}>
      {p.children}
    </span>
  )
}

function Edge(p: { seed: string; side: "top" | "bottom" }) {
  return (
    <div className={"jf-edge jf-edge-" + p.side} aria-hidden="true">
      <div className="jf-edge-fibre" style={{ clipPath: torn(p.seed + "f", p.side, 90, 18) }} />
      <div className="jf-edge-face" style={{ clipPath: torn(p.seed, p.side, 72, 14) }} />
    </div>
  )
}

function headingLabel(a: string, b?: string) {
  const raw = [a, b].filter(Boolean).join(" ")
  return raw.charAt(0) + raw.slice(1).toLowerCase()
}

function Head(p: { a: string; b?: string; tools?: string; align?: "left" | "right"; note?: string }) {
  const title = headingLabel(p.a, p.b)
  return (
    <header className="jf-head jf-rv">
      <h2 className="jf-h2">{title}</h2>
      {p.tools ? <p className="jf-tools">Tools used: {p.tools}</p> : null}
      {p.note ? <p className="jf-note">{p.note}</p> : null}
    </header>
  )
}

function ServiceStrip({ inert, groupRef }: { inert?: boolean; groupRef?: React.Ref<HTMLUListElement> }) {
  return (
    <ul ref={groupRef} aria-hidden={inert || undefined} aria-label={inert ? undefined : "Services"}>
      {servicesStrip.map((label) => (
        <li key={label}>
          <span aria-hidden="true" />
          {label}
        </li>
      ))}
    </ul>
  )
}

function ServiceMarquee() {
  const root = React.useRef<HTMLDivElement | null>(null)
  const group = React.useRef<HTMLUListElement | null>(null)
  const [shift, setShift] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [held, setHeld] = React.useState(false)

  React.useLayoutEffect(() => {
    const el = group.current
    if (!el) return
    const measure = () => setShift(el.getBoundingClientRect().width)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  React.useEffect(() => {
    const el = root.current
    if (!el) return
    let offscreen = false
    const sync = () => setHeld(offscreen || document.hidden)
    const io =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            ([entry]) => {
              offscreen = !entry.isIntersecting
              sync()
            },
            { threshold: 0.15 }
          )
    io?.observe(el)
    document.addEventListener("visibilitychange", sync)
    return () => {
      io?.disconnect()
      document.removeEventListener("visibilitychange", sync)
    }
  }, [])

  const duration = shift > 0 ? Math.max(18, shift / 52) : 28
  const ready = shift > 0

  return (
    <div
      ref={root}
      className={"jf-marquee" + (ready ? " is-ready" : "") + (paused || held ? " is-paused" : "")}
      style={{ ["--jf-shift" as string]: shift + "px", ["--jf-duration" as string]: duration + "s" } as React.CSSProperties}
    >
      <div className="jf-marquee-viewport">
        <div className="jf-marquee-track">
          <ServiceStrip groupRef={group} />
          <ServiceStrip inert />
        </div>
      </div>
      <button
        type="button"
        className="jf-marquee-pause"
        aria-pressed={paused}
        aria-label={paused ? "Play service carousel" : "Pause service carousel"}
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? (
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
          </svg>
        ) : (
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="M4 2.5h3v11H4zm5 0h3v11H9z" fill="currentColor" />
          </svg>
        )}
      </button>
    </div>
  )
}

function Phone(p: { children: React.ReactNode; className?: string }) {
  return (
    <div className={"jf-phone " + (p.className ?? "")}>
      <div className="jf-phone-screen">
        <span className="jf-notch" aria-hidden="true" />
        {p.children}
      </div>
    </div>
  )
}

/** A tall email shown at full width inside a fixed frame the visitor can scroll. */
function EmailFrame(p: { pic: Pic; className?: string }) {
  return (
    <div className={"jf-email " + (p.className ?? "")} tabIndex={0} role="region" aria-label={p.pic.alt + ", scrollable"}>
      <Img pic={p.pic} />
    </div>
  )
}

export default function SuzyFolio() {
  const root = React.useRef<HTMLDivElement | null>(null)
  const [ready, setReady] = React.useState(false)

  React.useEffect(() => {
    const el = root.current
    if (!el) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const t = window.setTimeout(() => setReady(true), 40)
    const items = Array.from(el.querySelectorAll(".jf-rv"))
    if (reduced || typeof IntersectionObserver === "undefined") {
      items.forEach((n) => n.classList.add("jf-in"))
      return () => window.clearTimeout(t)
    }
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es)
          if (e.isIntersecting) {
            e.target.classList.add("jf-in")
            io.unobserve(e.target)
          }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 }
    )
    items.forEach((n) => io.observe(n))
    return () => {
      window.clearTimeout(t)
      io.disconnect()
    }
  }, [])

  const mail = "mailto:" + person.email

  return (
    <div ref={root} className={"jf-root" + (ready ? " jf-ready" : "")}>
      <a className="jf-skip" href="#about">
        Skip to content
      </a>

      {/* hero */}
      <section className="jf-ink jf-hero" id="top">
        <nav className="jf-nav" aria-label="Primary">
          <a className="jf-brand" href="#top">
            Suzette Sun
          </a>
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
          </ul>
          <a className="jf-nav-cv" href={person.cv} download>
            Download CV
          </a>
        </nav>

        <div className="jf-title">
          <p className="jf-kicker">Digital marketing portfolio</p>
          <h1 className="jf-h1">Suzette Elyza Sun</h1>
          <p className="jf-role">Digital marketing, campaigns, and marketing operations. Based in the Philippines, working with teams in Singapore and the U.S.</p>
          <ul className="jf-chips-hero">
            {heroChips.map((chip) => (
              <li key={chip.name}>
                <span style={{ background: chip.color }} aria-hidden="true" />
                {chip.name}
              </li>
            ))}
          </ul>
        </div>

        <figure className="jf-scene">
          <img
            src="/assets/hero/hero-scene.webp"
            width={1401}
            height={1081}
            alt="Laptop workspace showing campaign work, tools, and service icons"
            loading="eager"
            decoding="async"
          />
        </figure>

        <ul className="jf-proof">
          {proof.map((item) => (
            <li key={item.label}>
              <b>{item.value}</b>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>

        <ServiceMarquee />
        <a className="jf-about-tab" href="#about">
          About Suzette
        </a>
      </section>

      {/* about */}
      <section className="jf-paper jf-about" id="about">
        <Edge seed="about-top" side="top" />
        <div className="jf-sheet jf-rv">
          <div>
            <h2 className="jf-h3">Introduction</h2>
            <p>
              I am <b>Suzette Elyza Sun</b>, a multidisciplinary digital marketing professional based in Imus, Cavite. I take campaigns from planning through launch across
              social, email, CRM, automation, landing pages, SEO, and analytics, and I work remotely with teams in Singapore and the United States. I pair{" "}
              <b>creative execution</b> with <b>organized marketing operations</b>.
            </p>
            <h2 className="jf-h3">Experience</h2>
            <ul className="jf-xp">
              {experience.map((x) => (
                <li key={x.org}>
                  <b>{x.role}</b>, {x.org}
                  <span>
                    {x.where} | {x.dates}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="jf-h3">Education</h2>
            <p>
              <b>Pamantasan ng Lungsod ng Maynila</b>
              <br />
              Bachelor of Science in Psychology | 2019 - 2023
              <br />
              Magna Cum Laude, DOST-SEI RA 7837 Scholar
            </p>
            <h2 className="jf-h3">Licenses</h2>
            <ul className="jf-xp">
              {licenses.map((l) => (
                <li key={l.title}>
                  <b>{l.title}</b>
                  <span>{l.issuer ? l.issuer + " | " + l.date : l.date}</span>
                </li>
              ))}
            </ul>
            <h2 className="jf-h3">Tools</h2>
            <ul className="jf-skills">
              {tools.map((s) => (
                <li key={s.name} title={s.name}>
                  <span aria-hidden="true">{s.short}</span>
                  <span className="jf-sr">{s.name}</span>
                </li>
              ))}
            </ul>
            <p className="jf-skill-names">{tools.map((s) => s.name).join(", ")}, plus Google Tag Manager, Meta, Google Ads, and Figma.</p>
          </div>
        </div>
        <Edge seed="about-bottom" side="bottom" />
      </section>

      {/* lead magnets */}
      <section className="jf-ink jf-posters" id="lead-magnets">
        <Head
          a="LEAD"
          b="MAGNETS"
          tools="Canva, WordPress"
          note="Branded checklists, guides, and scorecards for Atlantic Training's resource hub. Each one pairs with a landing page and is built to earn the download."
        />
        <div className="jf-poster-grid jf-rv">
          {leadMagnets.map((p) => (
            <Zoom key={p.src} pic={p} />
          ))}
        </div>
        <p className="jf-cap jf-cap-pad jf-rv">
          Atlantic Training, 2025-2026.{" "}
          <a className="jf-link" href={hub.links[0].url} target="_blank" rel="noopener noreferrer">
            See them on the live resource hub
          </a>
        </p>
      </section>

      {/* emails */}
      <section className="jf-paper jf-pub" id="emails">
        <Edge seed="pub-top" side="top" />
        <Head a="EMAIL" b="CAMPAIGNS" tools="Mailchimp, HubSpot, Canva" />
        <div className="jf-pub-pair jf-rv">
          <figure className="jf-pub-a">
            <Tape tilt={-4}>Atlantic Training</Tape>
            <EmailFrame pic={emailsHero[0]} />
            <figcaption>{emailsHero[0].label}</figcaption>
          </figure>
          <figure className="jf-pub-b">
            <EmailFrame pic={emailsHero[1]} />
            <figcaption>{emailsHero[1].label}</figcaption>
          </figure>
        </div>
        <p className="jf-cap jf-rv">
          Coffee & Compliance, a webinar series with a registration page and reminder flows. Back to School, a seat-boost promo for existing customers. Scroll inside each email
          to read it.
        </p>

        <div className="jf-block jf-rv">
          <Tape tilt={-2}>Lifecycle promos</Tape>
          <div className="jf-cards">
            {emailPromos.map((p) => (
              <Zoom key={p.src} pic={p} />
            ))}
          </div>
          <p className="jf-cap">
            Seasonal promos for existing customers: Sept-Oct course bundles, Back to School seat boosts, and a course access offer, sent to segmented lists with A/B-tested
            subject lines and UTM tracking.
          </p>
        </div>
        <Edge seed="pub-bottom" side="bottom" />
      </section>

      {/* social */}
      <section className="jf-ink jf-social" id="social">
        <Head
          a="SOCIAL"
          b="MEDIA"
          tools="Canva, Meta"
          note="An always-on content system for Atlantic Training across Facebook, LinkedIn, and X: question-led hooks, course launches, company updates, and editorial series in one brand voice."
        />
        <div className="jf-board jf-rv">
          {socialBoard.map((p) => (
            <Zoom key={p.src} pic={p} />
          ))}
          <Phone className="jf-phone-a">
            <div className="jf-feed">
              <div className="jf-feed-top">
                <span className="jf-avatar" aria-hidden="true">
                  A
                </span>
                <span>
                  <b>Atlantic Training</b>
                  <i>Feed preview</i>
                </span>
              </div>
              <div className="jf-feed-grid">
                {socialFeed.map((src) => (
                  <img key={src} src={src} alt="" width={200} height={200} loading="lazy" decoding="async" />
                ))}
              </div>
            </div>
          </Phone>
        </div>
        <div className="jf-cards jf-cards-ink jf-rv">
          {socialCards.map((p) => (
            <Zoom key={p.src} pic={p} />
          ))}
        </div>
        <p className="jf-cap jf-rv">Written, designed, and scheduled from 2025 to 2026, from new course announcements to compliance education series.</p>
      </section>

      {/* guides */}
      <section className="jf-paper jf-guides" id="guides">
        <Edge seed="guides-top" side="top" />
        <Head
          a="GUIDES"
          b="& ROADMAPS"
          tools="Canva, GoHighLevel"
          note="Curriculum roadmaps and payment decision guides for Invest Intelligent and Core Invest Institute, written to make each offer clear and help new students get started."
        />
        <div className="jf-guide-grid">
          {guides.map((g, i) => (
            <figure key={g.src} className="jf-guide jf-rv" style={{ ["--tilt" as string]: (i % 2 ? 1.4 : -1.4) + "deg" } as React.CSSProperties}>
              <Tape tilt={i % 2 ? 3 : -3}>{g.label}</Tape>
              <Zoom pic={g} />
            </figure>
          ))}
        </div>
        <p className="jf-cap jf-rv">Invest Intelligent Pte Ltd, 2024-2026. Open any guide to read it at full size.</p>
        <Edge seed="guides-bottom" side="bottom" />
      </section>

      {/* case studies */}
      <section className="jf-ink jf-cases" id="case-studies">
        <Head a="CASE" b="STUDIES" tools="Mailchimp, HubSpot, WordPress, Google Analytics" />

        <article className="jf-kit jf-rv">
          <Tape tilt={2} className="jf-kit-tape">
            Project 1
          </Tape>
          <EmailFrame pic={coffee.image} className="jf-kit-logo" />
          <div className="jf-kit-info">
            <h3 className="jf-kit-title">{coffee.title}</h3>
            <span className="jf-mini">{coffee.meta}</span>
            <p>{coffee.summary}</p>
            <dl className="jf-steps">
              {coffee.steps.map((s) => (
                <div key={s.h}>
                  <dt>{s.h}</dt>
                  <dd>{s.p}</dd>
                </div>
              ))}
            </dl>
            <ul className="jf-chips" aria-label="Deliverables">
              {coffee.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <a className="jf-link" href={coffee.link.url} target="_blank" rel="noopener noreferrer">
              {coffee.link.label}
            </a>
          </div>
        </article>

        <hr className="jf-dash" />

        <article className="jf-kit jf-kit-flip jf-rv">
          <Tape tilt={-3} className="jf-kit-tape">
            Project 2
          </Tape>
          <div className="jf-kit-info">
            <h3 className="jf-kit-title">{hub.title}</h3>
            <span className="jf-mini">{hub.meta}</span>
            <p>{hub.summary}</p>
            <span className="jf-mini">Live pages</span>
            <ul className="jf-chips jf-chips-links">
              {hub.links.map((l) => (
                <li key={l.url}>
                  <a href={l.url} target="_blank" rel="noopener noreferrer">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <Zoom pic={hub.image} className="jf-kit-logo" />
        </article>
      </section>

      {/* credentials */}
      <section className="jf-paper jf-pack" id="credentials">
        <Edge seed="pack-top" side="top" />
        <Head a="CREDENTIALS" note="Bachelor of Science in Psychology, Magna Cum Laude, from Pamantasan ng Lungsod ng Maynila, plus professional licenses and ongoing certifications." />
        <div className="jf-licenses jf-rv">
          {licenses.map((l, i) => (
            <div key={l.title} className="jf-slip" style={{ ["--tilt" as string]: (i ? 1.5 : -1.5) + "deg" } as React.CSSProperties}>
              <Tape tilt={i ? 4 : -4}>{l.date}</Tape>
              <b>{l.title}</b>
              {l.issuer ? <span>{l.issuer}</span> : null}
            </div>
          ))}
        </div>
        <span className="jf-mini jf-rv">Selected certifications</span>
        <ul className="jf-courses jf-rv">
          {courses.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <span className="jf-mini jf-rv">Professional development</span>
        <div className="jf-cert-grid jf-rv">
          {certs.map((c) => (
            <Zoom key={c.src} pic={c} />
          ))}
        </div>
        <Edge seed="pack-bottom" side="bottom" />
      </section>

      {/* thank you */}
      <footer className="jf-ink jf-thanks" id="contact">
        <div className="jf-ty jf-rv">
          <h2>Thank you</h2>
        </div>
        <p className="jf-ty-lead jf-rv">Open to roles in digital marketing, campaigns, and marketing operations. If you need someone who can design the work and run the system behind it, let's talk.</p>
        <div className="jf-contacts jf-rv">
          <a href={mail}>
            <span>Email</span>
            {person.email}
          </a>
          <a href={person.phoneHref}>
            <span>Phone</span>
            {person.phoneDisplay}
          </a>
          <a href={person.linkedin} target="_blank" rel="noopener noreferrer">
            <span>LinkedIn</span>
            {person.linkedinLabel}
          </a>
          <a href={person.cv} download>
            <span>Resume</span>
            Download CV (PDF)
          </a>
          <div>
            <span>Based in</span>
            {person.location}
          </div>
        </div>
        <p className="jf-fine">
          &copy; 2026 {person.fullName}. Work shown was made for Atlantic Training, Invest Intelligent, and Core Invest Institute.
        </p>
      </footer>
    </div>
  )
}
