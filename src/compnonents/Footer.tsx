import "../styling/footer.css";
import instagramIcon from "../assets/insta.png";
import linkedinIcon from "../assets/linkedin.png";
import behanceIcon from "../assets/behance.png";
import basketballIcon from "../assets/basketball.png";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">LOGO</div>

        <nav className="footer-nav">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About me</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#contact">Contact me</a>
        </nav>

        <div className="footer-socials">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={instagramIcon} alt="Instagram" />
          </a>
          <a
            href="https://dribbble.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={basketballIcon} alt="Dribbble" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={linkedinIcon} alt="LinkedIn" />
          </a>
          <a
            href="https://behance.net"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={behanceIcon} alt="Behance" />
          </a>
        </div>

        <div className="footer-contact">
          <div className="contact-item">
            <span className="icon">✉</span>
            <span>Mahmood.fazile7005@gmail.com</span>
          </div>
          <div className="contact-item">
            <span className="icon">📞</span>
            <span>+93 729 107 005</span>
          </div>
        </div>

        <div className="footer-copyright">
          Designed by @mahmood.fazile UI/UX designer
        </div>
      </div>
    </footer>
  );
}
