import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-scroll';
import heroImage from '../assets/hero.png';

const Hero = () => (
  <div className="content-width hero-content">
    <div className="hero-copy">
      <p className="eyebrow"><span className="status-dot" /> PORTFOLIO / 2026</p>
      <h1>Halo, saya<br /><span>Muhammad Nizar.</span></h1>
      <p className="hero-role">Web Developer</p>
      <p className="hero-description">
        Saya tertarik membangun website yang fungsional, mudah digunakan, dan memiliki tampilan yang terstruktur. Saat ini saya terus mengembangkan kemampuan dalam teknologi web dan pengembangan perangkat lunak.
      </p>
      <div className="hero-actions">
        <Link to="projects" smooth="easeInOutSine" duration={950} className="button button-primary">
          Lihat proyek <ArrowUpRight size={17} />
        </Link>
        <Link to="contact" smooth="easeInOutSine" duration={950} className="button button-secondary">
          Hubungi saya
        </Link>
      </div>
      <div className="hero-meta">
        <span>Berbasis di Bogor, Indonesia</span>
        <span className="meta-divider" />
        <span>Terbuka untuk belajar dan berkolaborasi</span>
      </div>
    </div>

    <div className="hero-visual">
      <div className="photo-frame">
        <img src={heroImage} alt="Foto profil Muhammad Nizar" />
      </div>
      <div className="photo-caption">
        <span className="caption-index">01 / 01</span>
        <span>Muhammad Nizar</span>
      </div>
    </div>

    <Link to="skills" smooth="easeInOutSine" duration={950} className="scroll-cue" aria-label="Lihat bagian keahlian">
      <ArrowDown size={16} /> <span>Scroll untuk melihat lebih lanjut</span>
    </Link>
  </div>
);

export default Hero;
