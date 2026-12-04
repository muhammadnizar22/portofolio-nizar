import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { useForm, ValidationError } from '@formspree/react';

const Contact = () => {
  const [state, handleSubmit] = useForm('xredabeo');

  return (
    <div className="content-width">
      <div className="section-heading section-heading-row">
        <div>
          <p className="eyebrow">05 / KONTAK</p>
          <h2>Mari terhubung</h2>
        </div>
        <p className="section-description">Punya pertanyaan, ide, atau ingin berdiskusi? Silakan hubungi saya melalui informasi berikut.</p>
      </div>

      <div className="contact-layout">
        <div className="contact-copy">
          <h3>Terbuka untuk percakapan.</h3>
          <p>Saya terbuka untuk membahas peluang baru, ide menarik, kolaborasi, atau sekadar berkenalan.</p>
          <div className="contact-details">
            <a href="mailto:nizarmuhammad.work@gmail.com" className="contact-detail">
              <span className="contact-icon"><Mail size={18} /></span>
              <span><small>Email</small><strong>nizarmuhammad.work@gmail.com</strong></span>
            </a>
            <a href="tel:+6282125422984" className="contact-detail">
              <span className="contact-icon"><Phone size={18} /></span>
              <span><small>Telepon</small><strong>+62 821 2542 2984</strong></span>
            </a>
            <div className="contact-detail">
              <span className="contact-icon"><MapPin size={18} /></span>
              <span><small>Lokasi</small><strong>Kecamatan Cisarua, Kabupaten Bogor, Jawa Barat</strong></span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-heading"><h3>Kirim pesan</h3><span>* Wajib diisi</span></div>
          <label htmlFor="name">Nama Anda</label>
          <input id="name" name="name" type="text" placeholder="Nama lengkap" required />
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="nama@email.com" required />
          <ValidationError prefix="Email" field="email" errors={state.errors} className="form-error" />
          <label htmlFor="message">Pesan</label>
          <textarea id="message" name="message" rows={5} placeholder="Tuliskan pesan Anda..." required />
          <ValidationError prefix="Pesan" field="message" errors={state.errors} className="form-error" />
          <button type="submit" className="button button-primary form-submit" disabled={state.submitting}>
            <Send size={16} /> {state.submitting ? 'Mengirim...' : 'Kirim pesan'}
          </button>
          {state.succeeded && <p className="form-success">Terima kasih! Pesan Anda berhasil dikirim.</p>}
        </form>
      </div>
    </div>
  );
};

export default Contact;
