import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-scroll';

const Footer = () => (
  <footer className="site-footer">
    <div className="content-width footer-main">
      <div className="footer-brand">
        <Link to="hero" smooth duration={500} className="brand-mark">NIZAR<span>.</span></Link>
        <p>Web Developer<br />Bogor, Indonesia</p>
      </div>
      <div className="footer-nav">
        <span className="footer-label">Navigasi</span>
        <Link to="skills" smooth duration={500}>Keahlian</Link>
        <Link to="education" smooth duration={500}>Pendidikan</Link>
        <Link to="projects" smooth duration={500}>Proyek</Link>
        <Link to="contact" smooth duration={500}>Kontak</Link>
      </div>
      <div className="footer-socials">
        <span className="footer-label">Temukan saya</span>
        <a href="https://github.com/MNizarrr" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14} /></a>
        <a href="https://www.linkedin.com/in/nizar-muhammad-598333330/" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
        <a href="https://www.instagram.com/nizarryu/" target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight size={14} /></a>
        <a href="mailto:nizarmuhammad.work@gmail.com">Email <ArrowUpRight size={14} /></a>
      </div>
    </div>
    <div className="content-width footer-bottom">
      <span>© {new Date().getFullYear()} Muhammad Nizar</span>
      <span>Dirancang dan dikembangkan oleh Nizar.</span>
    </div>
  </footer>
);

export default Footer;
