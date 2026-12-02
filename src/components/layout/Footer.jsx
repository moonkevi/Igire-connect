
import igireLogo from '../../assets/logo-igire.avif'
import { MapPin, Mail, Phone, ArrowUpRight } from 'lucide-react'
import '../../styles/Footer.css'

function Footer() {
  return (
    <footer className="footer" id="contact">

      <div className="footer-container">

        <div className="footer-brand">
          <img src={igireLogo} alt="IGiRE Rwanda logo" />

          <p>
            Connecting students, staff and campus services
            through one simple digital experience.
          </p>

          <div className="footer-socials">
            <h3>Follow IGiRE Rwanda</h3>

            <div className="social-icons">
              <a
                href="https://www.linkedin.com/company/igirerwanda"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                in
              </a>

              <a
                href="https://x.com/igirerwanda"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
              >
                X
              </a>
            </div>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About Us</a>
          <a href="/login">Login</a>
        </div>

        <div className="footer-links">
          <h3>Campus Services</h3>
          <a href="#requests">Student Requests</a>
          <a href="#booking">Resource Booking</a>
          <a href="#announcements">Announcements</a>
          <a href="#helpdesk">Help & Support</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>

          <p><MapPin size={17} /> Kigali, Rwanda</p>
          <p><Mail size={17} /> Contact IGiRE Rwanda</p>
          <p><Phone size={17} /> Official contact information</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Igire Connect.
          All rights reserved.
        </p>

        <a href="#top">
          Back to top <ArrowUpRight size={15} />
        </a>
      </div>

    </footer>
  )
}

export default Footer
