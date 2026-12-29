import { FEEDBACK_CARDS } from '../data/content';

export default function FeedbackSection() {
  return (
    <section id="suara" className="sec" aria-labelledby="suara-title" style={{ background: '#FBFCFF' }}>
      <div className="wrap" style={{ display: 'grid', gap: '24px' }}>
        <div className="pk-h">
          <h2 id="suara-title" className="stitle">
            Seperti Ini <span style={{ color: '#0065F4' }}>Feedback</span> yang Akan Anda Terima.
          </h2>
          <p className="fbs">
            Lihat contoh bagaimana panelis memberikan alasan dan penilaian terhadap desain kemasan
            Anda.
          </p>
        </div>

        <ol className="fbg">
          {FEEDBACK_CARDS.map((card) => (
            <li key={card.num} className={`fbc ${card.variant}`}>
              <div className="fbt">
                <dl className="fbp" style={{ margin: 0 }}>
                  <span className="fbl" aria-hidden="true">
                    {card.letter}
                  </span>
                  <div>
                    <dt>Preferensi</dt>
                    <dd>{card.pref}</dd>
                  </div>
                </dl>
                <span className="fbn" aria-hidden="true">
                  {card.num}
                </span>
              </div>
              <p className="fbq">
                {card.quoteBefore}
                <b>{card.quoteBold}</b>
                {card.quoteAfter}
              </p>
              <div className="fbk">
                <dl>
                  <dt>Kategori</dt>
                  <dd>{card.category}</dd>
                </dl>
                <img src={card.img} alt={card.alt} width="406" height="640" loading="lazy" />
              </div>
            </li>
          ))}
        </ol>

        <div className="fbi">
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <path
              d="M10 9v5M10 6.2v.1M17.5 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0z"
              fill="none"
              stroke="#DC6903"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div>
            <strong>Informasi preview</strong>
            <p>
              Feedback di atas merupakan contoh dari data demo (simulasi). Hasil feedback aktual
              akan ditampilkan berdasarkan respons panelis terhadap desain kemasan yang Anda
              kirimkan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
