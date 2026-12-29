function CheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="#0065F4" />
      <path
        d="M6 10.4l2.7 2.7L14 7.6"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function PricingSection({ onToCta }) {
  return (
    <section id="harga" className="sec" aria-labelledby="harga-title">
      <div className="wrap" style={{ display: 'grid', gap: '24px' }}>
        <div className="pk-h">
          <h2 id="harga-title" className="stitle">
            Pilih Paket yang Sesuai dengan Kebutuhan Anda.
          </h2>
          <p>
            Mulai dari pengujian sederhana hingga program pendampingan menyeluruh. Temukan solusi
            yang tepat untuk kebutuhan bisnis Anda.
          </p>
        </div>

        <div className="pks">
          <div className="pkc">
            <div className="pki">
              <span aria-hidden="true">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
                  <circle cx="12" cy="12" r="2.8" />
                </svg>
              </span>
              <h3>Cek Kesan Pertama</h3>
            </div>
            <p className="pkp">
              <strong>Rp39.000</strong>
              <span>per uji</span>
            </p>
            <p className="pkd">Untuk mengecek satu desain saja.</p>
            <ul className="pkl">
              <li><CheckIcon /><span>1 desain</span></li>
              <li><CheckIcon /><span>30 responden</span></li>
              <li><CheckIcon /><span>Cek pesan utamanya tertangkap</span></li>
              <li><CheckIcon /><span>Peta klik</span></li>
            </ul>
            <button type="button" className="btn btn-o pkb" onClick={onToCta}>
              Daftar Cek Kesan Pertama
            </button>
          </div>

          <div className="pkc main">
            <div className="pki">
              <span aria-hidden="true">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3.5" y="5" width="7" height="14" rx="1.8" />
                  <rect x="13.5" y="5" width="7" height="14" rx="1.8" fill="#FFFFFF" />
                </svg>
              </span>
              <h3>Duel Desain</h3>
            </div>
            <p className="pkp">
              <strong>Rp49.000</strong>
              <span>per uji</span>
            </p>
            <p className="pkd">Untuk memilih satu dari dua desain.</p>
            <ul className="pkl">
              <li><CheckIcon /><span>2 desain</span></li>
              <li><CheckIcon /><span>30 responden</span></li>
              <li><CheckIcon /><span>Alasan dari tiap panelis</span></li>
              <li><CheckIcon /><span>Ringkasan AI</span></li>
            </ul>
            <button type="button" className="btn btn-p pkb" onClick={onToCta}>
              Daftar Duel Desain
            </button>
          </div>

          <div className="pkc">
            <div className="pki">
              <span aria-hidden="true">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 19.5V6a1.2 1.2 0 0 1 1.200-1.200h3.600A1.200 1.200 0 0 1 15 6v13.500M9 11H4.700a1.200 1.200 0 0 0-1.200 1.200v7.300h17v-4.300a1.200 1.200 0 0 0-1.200-1.200H15" />
                </svg>
              </span>
              <h3>Peringkat 3 Desain</h3>
            </div>
            <p className="pkp">
              <strong>Rp79.000</strong>
              <span>per uji</span>
            </p>
            <p className="pkd">Untuk mengurutkan tiga desain sekaligus.</p>
            <ul className="pkl">
              <li><CheckIcon /><span>3 desain diurutkan</span></li>
              <li><CheckIcon /><span>30 responden</span></li>
            </ul>
            <button type="button" className="btn btn-o pkb" onClick={onToCta}>
              Daftar Peringkat 3 Desain
            </button>
          </div>

          <div className="pkc pkx">
            <div className="pki">
              <span aria-hidden="true">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="9" cy="8.5" r="3.2" />
                  <path d="M3 19c.4-3.4 2.8-5.2 6-5.2s5.6 1.8 6 5.2M15.5 5.6a3.2 3.2 0 0 1 0 5.8M17.8 14.3c1.8.8 2.9 2.4 3.2 4.7" />
                </svg>
              </span>
              <h3>Paket Program Binaan</h3>
            </div>
            <p className="pkp">
              <strong>Rp3 juta</strong>
              <span>per kelompok UMKM</span>
            </p>
            <p className="pkd">
              Untuk dinas, inkubator, atau program BUMN yang membantu banyak UMKM memperbaiki
              kemasannya.
            </p>
            <ul className="pkl">
              <li><CheckIcon /><span>Bisa untuk 30 UMKM sekaligus</span></li>
              <li><CheckIcon /><span>Tiap UMKM diuji 2 kali: kemasan lama, lalu kemasan baru</span></li>
              <li><CheckIcon /><span>Satu laporan: apakah kemasan barunya lebih disukai pembeli</span></li>
            </ul>
            <button type="button" className="btn btn-o pkb" onClick={onToCta}>
              Daftar Program Binaan
            </button>
          </div>
        </div>

        <p className="pkn">
          Juga tersedia <strong>Paket Cetak Aman</strong>: 5 uji Rp199.000, berlaku 3 bulan.{' '}
          <span style={{ opacity: 0.85 }}>(Harga usulan · tahap konsep)</span>
        </p>
      </div>
    </section>
  );
}
