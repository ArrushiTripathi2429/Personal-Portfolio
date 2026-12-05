import { useEffect, useRef } from 'react'

const research = [
  {
    title: 'Hinglish Offensive Language Detection Using NLP',
    role: 'Research Assistant, under Prof. Santosh Kumar Mishra',
    period: 'May 2026 – July 2026',
    color: {
      bg: 'rgba(192,132,252,0.08)',
      border: 'rgba(192,132,252,0.18)',
      accent: 'rgba(216,180,254,0.7)',
      dot: '#c084fc',
    },
    // wrap text in **double asterisks** to highlight it in cyan
    points: [
      'Developed a multi-head Hinglish offensive language detection model using Python, architecting data workflows across 5 dimensions (Sentiment, Sarcasm, Humor, Emotion, Harmfulness) to achieve **0.988 accuracy on Sarcasm**.',
      'Fine-tuned decoder LLMs (Gemma, Qwen, Llama) using QLoRA (4-bit quantization + LoRA adapters) on a single 24GB GPU, achieving **0.63 strict TAH-F1** — outperforming encoder-based baselines by **2.6x**.',
      'Designed full dataset pipeline on 6K sentences — YouTube scraping, AI-generated sentence pairing — achieving **91.1% accuracy, 0.876 macro-F1** on harm severity classification across 601 test samples.',
    ],
  },
]

// Turns "plain **highlight** plain" into styled spans
const renderPoint = (text) =>
  text.split('**').map((part, i) =>
    i % 2 === 1
      ? <span key={i} className="res-highlight">{part}</span>
      : <span key={i}>{part}</span>
  )

export default function ResearchExperience() {
  const ref = useRef(null)

  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.res-reveal').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&family=DM+Mono:wght@300;400&display=swap');

        .res-reveal { opacity: 0; transform: translateY(20px); transition: opacity 0.65s ease, transform 0.65s ease; }
        .res-reveal.visible { opacity: 1; transform: none; }

        .res-eyebrow {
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
        .res-eyebrow::before {
          content: '';
          width: 32px;
          height: 1px;
          background: rgba(192,132,252,0.35);
          display: block;
        }

        .res-heading {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(2.6rem, 5.5vw, 4.5rem);
          font-weight: 600;
          line-height: 1.1;
          color: rgba(255,255,255,0.96);
        }
        .res-heading em {
          font-style: italic;
          background: linear-gradient(110deg, #e2b0ff 0%, #9f8cf8 45%, #5bd2f0 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        /* Timeline */
        .res-timeline {
          position: relative;
          padding-left: 36px;
        }
        .res-timeline::before {
          content: '';
          position: absolute;
          left: 3px;
          top: 8px;
          bottom: 8px;
          width: 1px;
          background: linear-gradient(to bottom, rgba(129,140,248,0.45), rgba(129,140,248,0.05));
        }
        .res-marker {
          position: absolute;
          left: -36px;
          top: 30px;
          width: 7px;
          height: 7px;
          border-radius: 50%;
        }

        .res-card {
          position: relative;
          border-radius: 16px;
          padding: 28px 30px;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
        }
        .res-card:hover {
          transform: translateX(8px);
          box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        }

        .res-head {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-start;
          justify-content: space-between;
          gap: 8px 24px;
          margin-bottom: 20px;
        }
        .res-role {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(1.15rem, 2.2vw, 1.4rem);
          font-weight: 600;
          line-height: 1.3;
          color: rgba(255,255,255,0.92);
        }
        .res-company {
          font-size: 13px;
          font-weight: 300;
          letter-spacing: 0.01em;
          margin-top: 6px;
        }
        .res-period {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.28);
          font-weight: 300;
          padding-top: 6px;
          white-space: nowrap;
        }

        .res-points { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; }
        .res-point {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          font-size: 14px;
          font-weight: 300;
          line-height: 1.7;
          color: rgba(255,255,255,0.7);
        }
        .res-point-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          flex-shrink: 0;
          margin-top: 10px;
          background: rgba(103,232,249,0.7);
          box-shadow: 0 0 6px rgba(34,211,238,0.35);
        }
        .res-highlight {
          color: rgba(103,232,249,0.85);
          font-weight: 400;
        }

        @media (max-width: 600px) {
          .res-card { padding: 22px 20px; }
          .res-timeline { padding-left: 28px; }
          .res-marker { left: -28px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .res-reveal { transition: none; opacity: 1; transform: none; }
          .res-card { transition: none; }
        }
      `}</style>

      <section id="research" ref={ref} className="relative py-20" style={{ background: '#000000' }}>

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

          <div className="mb-10 res-reveal">
            <span className="res-eyebrow">NLP &amp; LLMs</span>
          </div>

          <h2 className="mb-14 res-heading res-reveal" style={{ transitionDelay: '0.05s' }}>
            Research <em>Experience</em>
          </h2>

          <div className="res-timeline">
            {research.map(({ title, role, period, color, points }, i) => (
              <div
                key={title}
                className="relative mb-6 res-reveal"
                style={{ transitionDelay: `${0.1 + i * 0.08}s` }}
              >
                <span
                  className="res-marker"
                  style={{ background: color.dot, boxShadow: `0 0 8px ${color.dot}88` }}
                />

                <div
                  className="res-card"
                  style={{ background: color.bg, border: `1px solid ${color.border}` }}
                >
                  <div className="res-head">
                    <div>
                      <div className="res-role">{title}</div>
                      <div className="res-company" style={{ color: color.accent }}>{role}</div>
                    </div>
                    <div className="res-period">{period}</div>
                  </div>

                  <ul className="res-points">
                    {points.map((p, j) => (
                      <li key={j} className="res-point">
                        <span className="res-point-dot" />
                        <span>{renderPoint(p)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  )
}