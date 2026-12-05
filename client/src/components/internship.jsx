import { useEffect, useRef } from 'react'

const experiences = [
  {
    role: 'Engineering Intern, Founder’s Office',
    company: 'Autumn Healthlabs Pvt. Ltd.',
    period: 'Aug 2026 – Sept 2026',
    loa: 'https://drive.google.com/file/d/19WJt5c6DkhzcxaxXSGLiQfv7l_EXPQuJ/view?usp=sharing',
    color: {
      bg: 'rgba(129,140,248,0.08)',
      border: 'rgba(129,140,248,0.18)',
      accent: 'rgba(165,180,252,0.7)',
      dot: '#818cf8',
    },
    points: [
      {
        lead: 'Optimized the latency of Clora’s research assistant from 5 seconds to 2 seconds',
        highlight: '(60% reduction)',
        tail: ', significantly improving real-time response performance and overall user experience.',
      },
      {
        lead: 'Built and deployed Clora’s website from scratch, taking it from concept to a fully live production site — now publicly discoverable and',
        highlight: 'indexed on Google Search',
        tail: '.',
      },
    ],
  },
]

export default function Experience() {
  const ref = useRef(null)

  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.exp-reveal').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&family=DM+Mono:wght@300;400&display=swap');

        .exp-reveal { opacity: 0; transform: translateY(20px); transition: opacity 0.65s ease, transform 0.65s ease; }
        .exp-reveal.visible { opacity: 1; transform: none; }

        .exp-eyebrow {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(192,132,252,0.5);
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 300;
        }
        .exp-eyebrow::before {
          content: '';
          width: 32px;
          height: 1px;
          background: rgba(192,132,252,0.35);
          display: block;
        }

        .exp-heading {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(2.6rem, 5.5vw, 4.5rem);
          font-weight: 600;
          line-height: 1.1;
          color: rgba(255,255,255,0.96);
        }
        .exp-heading em {
          font-style: italic;
          background: linear-gradient(110deg, #e2b0ff 0%, #9f8cf8 45%, #5bd2f0 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        /* Timeline */
        .exp-timeline {
          position: relative;
          padding-left: 36px;
        }
        .exp-timeline::before {
          content: '';
          position: absolute;
          left: 3px;
          top: 8px;
          bottom: 8px;
          width: 1px;
          background: linear-gradient(to bottom, rgba(129,140,248,0.45), rgba(129,140,248,0.05));
        }
        .exp-marker {
          position: absolute;
          left: -36px;
          top: 30px;
          width: 7px;
          height: 7px;
          border-radius: 50%;
        }

        .exp-card {
          position: relative;
          border-radius: 16px;
          padding: 28px 30px;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
        }
        .exp-card:hover {
          transform: translateX(8px);
          box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        }

        .exp-head {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-start;
          justify-content: space-between;
          gap: 8px 24px;
          margin-bottom: 20px;
        }
        .exp-role {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(1.15rem, 2.2vw, 1.4rem);
          font-weight: 600;
          line-height: 1.3;
          color: rgba(255,255,255,0.92);
        }
        .exp-company {
          font-size: 13px;
          font-weight: 300;
          letter-spacing: 0.01em;
          margin-top: 6px;
        }
        .exp-period {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.28);
          font-weight: 300;
          padding-top: 6px;
          white-space: nowrap;
        }

        .exp-points { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; }
        .exp-point {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          font-size: 14px;
          font-weight: 300;
          line-height: 1.7;
          color: rgba(255,255,255,0.7);
        }
        .exp-point-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          flex-shrink: 0;
          margin-top: 10px;
          background: rgba(103,232,249,0.7);
          box-shadow: 0 0 6px rgba(34,211,238,0.35);
        }
        .exp-highlight {
          color: rgba(103,232,249,0.85);
          font-weight: 400;
        }

        .exp-link {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(192,132,252,0.55);
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 22px;
          font-weight: 300;
          text-decoration: none;
          transition: all 0.2s ease;
        }
        .exp-link:hover { color: rgba(216,180,254,0.9); gap: 13px; }
        .exp-link:focus-visible { outline: 1px solid rgba(216,180,254,0.7); outline-offset: 4px; border-radius: 2px; }

        @media (max-width: 600px) {
          .exp-card { padding: 22px 20px; }
          .exp-timeline { padding-left: 28px; }
          .exp-marker { left: -28px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .exp-reveal { transition: none; opacity: 1; transform: none; }
          .exp-card { transition: none; }
        }
      `}</style>

      <section id="experience" ref={ref} className="relative py-20" style={{ background: '#000000' }}>

        {/* Subtle bg glows */}
        <div className="absolute pointer-events-none" style={{
          top: '8%', left: '4%', width: 300, height: 300, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(192,132,252,0.04) 0%, transparent 70%)',
        }} />
        <div className="absolute pointer-events-none" style={{
          bottom: '10%', right: '3%', width: 320, height: 320, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(129,140,248,0.05) 0%, transparent 70%)',
        }} />

        <div className="relative z-10 max-w-5xl px-6 mx-auto">

          <div className="mb-10 exp-reveal">
            <span className="exp-eyebrow">Internship</span>
          </div>

          <h2 className="mb-14 exp-heading exp-reveal" style={{ transitionDelay: '0.05s' }}>
            Professional <em>Experience</em>
          </h2>

          <div className="exp-timeline">
            {experiences.map(({ role, company, period, loa, color, points }, i) => (
              <div
                key={role + company}
                className="relative mb-6 exp-reveal"
                style={{ transitionDelay: `${0.1 + i * 0.08}s` }}
              >
                <span
                  className="exp-marker"
                  style={{ background: color.dot, boxShadow: `0 0 8px ${color.dot}88` }}
                />

                <div
                  className="exp-card"
                  style={{ background: color.bg, border: `1px solid ${color.border}` }}
                >
                  <div className="exp-head">
                    <div>
                      <div className="exp-role">{role}</div>
                      <div className="exp-company" style={{ color: color.accent }}>{company}</div>
                    </div>
                    <div className="exp-period">{period}</div>
                  </div>

                  <ul className="exp-points">
                    {points.map((p, j) => (
                      <li key={j} className="exp-point">
                        <span className="exp-point-dot" />
                        <span>
                          {p.lead}{' '}
                          <span className="exp-highlight">{p.highlight}</span>
                          {p.tail}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {loa && (
                    <a href={loa} target="_blank" rel="noopener noreferrer" className="exp-link">
                      View letter of appointment
                      <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  )
}