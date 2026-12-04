import { useState } from 'react';
import { ArrowUpRight, Monitor, Smartphone } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projectGroups = {
  web: [
    { title: 'Small Cake Shop', description: 'Website untuk melakukan transaksi jual beli kue', tech: ['React.js', 'Express.js', 'MySQL', 'Tailwind'], github: 'https://github.com/MNizarrr/Small-Cake-Shop', image: '/project-picture/ukel.png' },
    { title: 'Website Waktu Shalat', description: 'Website untuk melihat jadwal waktu shalat berdasarkan kota di Indonesia.', tech: ['React.js', 'JavaScript', 'Tailwind', 'API'], github: 'https://github.com/MNizarrr/Prayer-Schedule-App', image: '/project-picture/fetch-api.png' },
    { title: 'Website Gizi', description: 'Website untuk menghitung kebutuhan gizi dan mengatur jadwal olahraga.', tech: ['Laravel', 'PHP', 'Chart.js', 'SQL'], github: 'https://github.com/MNizarrr/Nutrition-Project', image: '/project-picture/gizi-fit.png' },
    { title: 'Website Portfolio', description: 'Website portfolio personal dengan React, Tailwind, dan animasi halus.', tech: ['React', 'TailwindCSS'], github: 'https://github.com/MNizarrr/portofolio-nizar', image: '/project-picture/porto.png' },
  ],
  mobile: [
    { title: 'Alarm', description: 'Aplikasi alarm', tech: ['Flutter', 'Dart'], github: 'https://github.com/MNizarrr/alarm-app', image: '/project-picture/alarm.png' },
    { title: 'Mobile Project 2', description: 'Layout kartu ini disiapkan untuk screenshot portrait aplikasi mobile.', tech: ['Flutter', 'Firebase'], github: '#', image: '' },
    { title: 'Mobile Project 2', description: 'Layout kartu ini disiapkan untuk screenshot portrait aplikasi mobile.', tech: ['Flutter', 'Firebase'], github: '#', image: '' },
  ],
};

const ProjectCard = ({ project, index, mobile }) => (
  <article className={`project-item ${mobile ? 'project-mobile' : ''}`}>
    <div className="project-image-wrap">
      {project.image ? (
        <img src={project.image} alt={`Tampilan ${project.title}`} loading="lazy" />
      ) : (
        <div className="project-image-placeholder">Preview belum tersedia</div>
      )}
      <span className="project-index">PROJECT / {String(index + 1).padStart(2, '0')}</span>
    </div>
    <div className="project-content">
      <div className="project-title-line">
        <h3>{project.title}</h3>
        {project.github !== '#' && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`Buka GitHub ${project.title}`} className="project-external"><ArrowUpRight size={18} /></a>
        )}
      </div>
      <p>{project.description}</p>
      <ul className="tag-list">{project.tech.map((tag) => <li key={tag}>{tag}</li>)}</ul>
      {project.github !== '#' && (
        <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-link project-github"><FaGithub size={15} /> Lihat repository</a>
      )}
    </div>
  </article>
);

const Projects = () => {
  const [activeTab, setActiveTab] = useState('web');
  const activeProjects = projectGroups[activeTab];
  const isMobile = activeTab === 'mobile';

  return (
    <div className="content-width">
      <div className="section-heading section-heading-row">
        <div>
          <p className="eyebrow">04 / KARYA</p>
          <h2>Proyek pilihan</h2>
        </div>
        <p className="section-description">Beberapa proyek yang saya kerjakan sebagai bagian dari proses belajar dan eksplorasi.</p>
      </div>

      <div className="project-tabs" role="tablist" aria-label="Kategori proyek">
        <button type="button" role="tab" aria-selected={activeTab === 'web'} className={activeTab === 'web' ? 'selected' : ''} onClick={() => setActiveTab('web')}><Monitor size={16} /> Web projects</button>
        <button type="button" role="tab" aria-selected={activeTab === 'mobile'} className={activeTab === 'mobile' ? 'selected' : ''} onClick={() => setActiveTab('mobile')}><Smartphone size={16} /> Mobile projects</button>
      </div>

      <div className={`project-grid ${isMobile ? 'mobile-project-grid' : ''}`}>
        {activeProjects.map((project, index) => <ProjectCard key={`${activeTab}-${index}`} project={project} index={index} mobile={isMobile} />)}
      </div>
    </div>
  );
};

export default Projects;
