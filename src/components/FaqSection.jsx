import { useState } from 'react';
import { FAQS } from '../data/content';

export default function FaqSection() {
  const [openFaq, setOpenFaq] = useState(-1);

  return (
    <section id="faq" className="sec" aria-labelledby="faq-title" style={{ background: '#FBFCFF' }}>
      <div className="wrap narrow" style={{ display: 'grid', gap: '32px' }}>
        <h2
          id="faq-title"
          className="stitle"
          style={{ marginBottom: 'calc(var(--sh) - 32px)', textAlign: 'center' }}
        >
          Pertanyaan terkait&nbsp;<span style={{ color: '#0065F4' }}>TesKemas.</span>
        </h2>
        <div className="faq">
          {FAQS.map((item, i) => {
            const expanded = openFaq === i;
            const panelId = `faq-${i}`;
            return (
              <div key={item.q} className="faqi">
                <h3>
                  <button
                    type="button"
                    className="faqb"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setOpenFaq((prev) => (prev === i ? -1 : i))}
                  >
                    <span>{item.q}</span>
                    <span className="faqx" aria-hidden="true" />
                  </button>
                </h3>
                <div id={panelId} className="faqp" data-open={expanded ? 'true' : 'false'}>
                  <div>
                    <p className="faqa">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
