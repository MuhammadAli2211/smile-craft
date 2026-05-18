
import './footer.css';
import tooth from "./assets/tooth.png";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

function Footer() {
    return (
        <footer className="footer-container">

            <div className="footer-cta-banner">
                <h2>Ready to book your dental care session?</h2>
                <button
                    className="cta-btn"
                    onClick={() => {
                        window.location.href = "#appointment-section";
                    }}
                >
                    Book An Appointment
                </button>
            </div>

            <div className="footer-main-content">

                <div className="footer-col brand-col">
                    <div className="footer-logo">
                        <img src={tooth} alt="SmileCraft Logo" />
                        <div>
                            <h3>SmileCraft</h3>
                            <p className="sub-logo-text">Dentures & Implants</p>
                        </div>
                    </div>
                    <p className="brand-desc">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod
                        tempor exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </p>
                    <div className="social-icons">
                        <a href="#" className="social-link">
                            <FaFacebookF />
                        </a>

                        <a href="#" className="social-link">
                            <FaInstagram />
                        </a>

                        <a href="#" className="social-link">
                            <FaYoutube />
                        </a>
                    </div>
                </div>

                <div className="footer-col links-col">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#about-section">About</a></li>
                        <li><a href="#service">Services</a></li>
                        <li><a href="#compare-section">Testimonials</a></li>
                        <li><a href="#contact-section">Contact Us</a></li>
                    </ul>
                </div>


                <div className="footer-col newsletter-col">
                    <h3>Newsletter</h3>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.</p>
                    <div className="newsletter-input-wrapper">
                        <input type="email" placeholder="Your Email Here" />
                        <button type="submit" className="newsletter-btn">
                            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                            </svg>
                        </button>
                    </div>
                </div>

            </div>

            <div className="footer-bottom-bar">
                <p className="copyright-text">Copyright @2026 SmileCraft Dentures and Implants. All Rights Reserved</p>
                <div className="footer-legal-links">
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms & Conditions</a>
                </div>
            </div>

        </footer>
    );
}

export default Footer;