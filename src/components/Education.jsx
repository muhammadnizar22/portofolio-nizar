import { CalendarDays, MapPin } from 'lucide-react';

const education = [
  { title: 'SDN Cisarua 05', institution: 'SD Negeri', period: '2015 – 2021', location: 'Kabupaten Bogor' },
  { title: 'SMPN 01 Cisarua', institution: 'SMP Negeri', period: '2021 – 2024', location: 'Kabupaten Bogor' },
  { title: 'SMKS Wikrama Bogor', institution: 'SMK Swasta', period: '2024 – Sekarang', location: 'Kota Bogor' },
];

const Education = () => (
  <div className="content-width">
    <div className="section-heading section-heading-row">
      <div>
        <p className="eyebrow">02 / PENDIDIKAN</p>
        <h2>Riwayat pendidikan</h2>
      </div>
      <p className="section-description">Perjalanan pendidikan yang membentuk dasar pengetahuan dan keterampilan saya.</p>
    </div>

    <div className="education-list">
      {education.map((edu, index) => (
        <article className="education-row" key={edu.title}>
          <span className="education-number">0{index + 1}</span>
          <div className="education-name">
            <span className="education-type">{edu.institution}</span>
            <h3>{edu.title}</h3>
          </div>
          <div className="education-detail"><CalendarDays size={15} /><span>{edu.period}</span></div>
          <div className="education-detail"><MapPin size={15} /><span>{edu.location}</span></div>
        </article>
      ))}
    </div>
  </div>
);

export default Education;
