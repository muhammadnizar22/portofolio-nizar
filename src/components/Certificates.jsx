import { ExternalLink } from 'lucide-react';

const certificates = [
  { id: '01', title: 'Belajar Dasar Pemrograman Web', issuer: 'Dicoding', year: '2024', image: '/certificates/certificate-01.jpg', credentialUrl: '/certificates/certificate-01.jpg', buttonLabel: 'Buka Sertifikat' },
  { id: '02', title: 'Belajar Dasar Pemrograman JavaScript', issuer: 'Dicoding', year: '2025', image: '/certificates/certificate-02.jpg', credentialUrl: '/certificates/certificate-02.jpg', buttonLabel: 'Buka Sertifikat' },
  { id: '03', title: 'Belajar Dasar AI', issuer: 'Dicoding', year: '2025', image: '/certificates/certificate-03.jpg', credentialUrl: '/certificates/certificate-03.jpg', buttonLabel: 'Buka Sertifikat' },
  { id: '04', title: 'Memulai Pemrograman Dengan C', issuer: 'Dicoding', year: '2025', image: '/certificates/certificate-04.jpg', credentialUrl: '/certificates/certificate-04.jpg', buttonLabel: 'Buka Sertifikat' },
  { id: '05', title: 'Belajar Dasar Cloud dan Gen AI di AWS', issuer: 'Dicoding', year: '2025', image: '/certificates/certificate-05.jpg', credentialUrl: '/certificates/certificate-05.jpg', buttonLabel: 'Buka Sertifikat' },
  { id: '06', title: 'Keselamatan dan Kesehatan Kerja', issuer: 'International Labour Organization', year: '2024', image: '/certificates/certificate-06.jpg', credentialUrl: '/certificates/certificate-06.jpg', buttonLabel: 'Buka Sertifikat' },
  { id: '07', title: 'Rahasia Prompt Engineering', issuer: 'ElevAIte with Dicoding', year: '2026', image: '/certificates/certificate-07.jpg', credentialUrl: '/certificates/certificate-07.jpg', buttonLabel: 'Buka Sertifikat' },
  { id: '08', title: 'Konsep Pemrograman Micro Skill', issuer: 'Komdigi', year: '2025', image: '/certificates/certificate-08.jpg', credentialUrl: '/certificates/certificate-08.jpg', buttonLabel: 'Buka Sertifikat' },
  { id: '09', title: 'Designing Using Canva', issuer: 'My Skill', year: '2025', image: '/certificates/certificate-09.jpg', credentialUrl: '/certificates/certificate-09.jpg', buttonLabel: 'Buka Sertifikat' },
  { id: '10', title: 'UX Writing Introduction', issuer: 'My Skill', year: '2025', image: '/certificates/certificate-10.jpg', credentialUrl: '/certificates/certificate-10.jpg', buttonLabel: 'Buka Sertifikat' },
  { id: '11', title: 'WordPress Introduction', issuer: 'My Skill', year: '2025', image: '/certificates/certificate-11.jpg', credentialUrl: '/certificates/certificate-11.jpg', buttonLabel: 'Buka Sertifikat' },
  { id: '12', title: 'Data Analysis Fundamental', issuer: 'My Skill', year: '2025', image: '/certificates/certificate-12.jpg', credentialUrl: '/certificates/certificate-12.jpg', buttonLabel: 'Buka Sertifikat' },
];

const Certificates = () => (
  <div className="content-width">
    <div className="section-heading section-heading-row">
      <div>
        <p className="eyebrow">03 / SERTIFIKASI</p>
        <h2>Sertifikat</h2>
      </div>
      <p className="section-description">Dokumentasi pelatihan dan pembelajaran yang telah saya selesaikan.</p>
    </div>

    <div className="certificate-grid">
      {certificates.map((certificate) => (
        <article className="certificate-item" key={certificate.id}>
          <a className="certificate-image" href={certificate.credentialUrl || certificate.image} target="_blank" rel="noreferrer" aria-label={`Lihat ${certificate.title}`}>
            <img src={certificate.image} alt={certificate.title} loading="lazy" />
            <span className="certificate-open"><ExternalLink size={16} /></span>
          </a>
          <div className="certificate-info">
            <div className="certificate-meta"><span>{certificate.issuer}</span><span>{certificate.year}</span></div>
            <h3>{certificate.title}</h3>
            <a className="text-link" href={certificate.credentialUrl || certificate.image} target="_blank" rel="noreferrer">
              {certificate.buttonLabel || 'Buka Sertifikat'} <ExternalLink size={14} />
            </a>
          </div>
        </article>
      ))}
    </div>
  </div>
);

export default Certificates;
