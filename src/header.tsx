import { FaPhoneAlt } from "react-icons/fa";
import tooth from "./assets/tooth.png";
import "./header.css";

function Header() {
  return (
    <header className="header">

      <div className="logoSection">
        <img src={tooth} alt="Teeth" id="tooth" />

        <div className="logoText">
          <span id="SmileCraft">SmileCraft</span>
          <span id="dentures">Dentures & Implants</span>
        </div>
      </div>

      <nav id="frame">
        <a href="#home">Home</a>
        <a href="#about-section">About</a>
        <a href="#service">Services</a>
        <a href="#appointment-section">Appointment</a>
        <a href="#doctor-section">Gallery</a>
        <a href="#compare-section">Blogs</a>
      </nav>

      <div className="buttons-header">
        <button id="book">Book Now</button>

        <button id="contact">
          <FaPhoneAlt />
        </button>
      </div>

    </header>
  );
}

export default Header;