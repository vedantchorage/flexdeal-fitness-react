import React from 'react';
import { Link } from 'react-router-dom';
import { FaDumbbell, FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import '../../styles/footer.css';

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-container">
          <div className="footer-about">
            <Link to="/" className="footer-logo">
              <FaDumbbell /> VEDANT FITNESS
            </Link>
            <p>We're dedicated to providing premium fitness equipment and accessories to help you achieve your health and wellness goals.</p>
            <div className="social-links">
              <a href="https://www.facebook.com/share/1Yt1FHYEiY/" target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>
              <a href="https://www.instagram.com/VEDANT FITNESS_fitness/" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
              <a href="#"><FaTwitter /></a>
              <a href="https://youtube.com/@VEDANT FITNESSfitness?si=zRc_VhNylrBo-BK7" target="_blank" rel="noopener noreferrer"><FaYoutube /></a>
            </div>
          </div>
          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">HomeFitness</Link></li>
              <li><Link to="/gym-fitness">GymFitness</Link></li>
              <li><Link to="/accessories">Accessories</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
          <div className="footer-contact">
            <h3>Contact Us</h3>
            <div className="contact-item">
              <FaMapMarkerAlt />
              <div>Chorage House,Old Pune Highway,satara-415002</div>
            </div>
            <div className="contact-item">
              <FaPhoneAlt />
              <div>+919322687436</div>
            </div>
            <div className="contact-item">
              <FaEnvelope />
              <div>vedantchorage15@gmail.com</div>
            </div>
          </div>
        </div>
        <div className="copyright">
          &copy; 2026 VEDANT FITNESS. All Rights Reserved. Design Vedant Chorage
        </div>
      </div>
    </footer>
  );
};

export default Footer;