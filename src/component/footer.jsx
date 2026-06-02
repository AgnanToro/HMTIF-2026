import {
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
  FaYoutube,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";
import "./footer.css";
import footerImage from "/public/assets/img/Logo.png";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-page">
      <div className="footer-body">
        {/* Brand Section */}
        <div className="footer-brand">
          <img src={footerImage} alt="Logo HM TIF UNISSULA" />
          <h2>HM TIF UNISSULA</h2>
        </div>

        {/* Info Section: Map + Contact */}
        <div className="footer-info">
          <div className="footer-map">
            <iframe
              title="Lokasi HM TIF UNISSULA"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1035.0387296749984!2d110.45885857709645!3d-6.954516661015501!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e70f33d6b563227%3A0x46597d1bdae2f728!2sFakultas%20Teknologi%20Industri%20Unissula!5e0!3m2!1sid!2sid!4v1747559589537!5m2!1sid!2sid"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="footer-contact">
            <h4>Kontak Kami</h4>
            <div className="contact-item">
              <FaEnvelope aria-hidden="true" />
              <span>hmj.informatika@unissula.ac.id</span>
            </div>
            <div className="contact-item">
              <FaPhone aria-hidden="true" />
              <span>+62 831-7267-3146</span>
            </div>
            <div className="contact-item">
              <FaMapMarkerAlt aria-hidden="true" />
              <span>
                Jl. Kaligawe Raya No.Km.4, Terboyo Kulon, Kec. Genuk, Kota
                Semarang, Jawa Tengah 50112
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: Copyright + Social Media */}
      <div className="footer-bottom">
        <p>&copy; {currentYear} HM TIF Unissula. All Rights Reserved.</p>
        <div className="social-media" aria-label="Media sosial">
          <a
            className="social-btn whatsapp"
            href="https://wa.me/6283172673146"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp HM TIF Unissula"
          >
            <FaWhatsapp />
          </a>
          <a
            className="social-btn tiktok"
            href="https://www.tiktok.com/@hm_tifunissula?is_from_webapp=1&sender_device=pc"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok HM TIF Unissula"
          >
            <FaTiktok />
          </a>
          <a
            className="social-btn instagram"
            href="https://www.instagram.com/hmtif_unissula/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram HM TIF Unissula"
          >
            <FaInstagram />
          </a>
          <a
            className="social-btn youtube"
            href="https://www.youtube.com/@hmtifunissula"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube HM TIF Unissula"
          >
            <FaYoutube />
          </a>
        </div>
      </div>
    </footer>
  );
};
