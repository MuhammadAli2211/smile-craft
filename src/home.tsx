import tooth from './assets/tooth.png'
import tooth2 from './assets/tooth2.png'
import './home.css'
import { FaPhoneAlt } from "react-icons/fa";

function Home() {
  return (
    <>
      <header className='header'>

        <div className='logoSection'>
          <img src={tooth} alt="Teeth" id='tooth' />

          <div>
            <span id='SmileCraft'>SmileCraft</span>
            <br />
            <span id='dentures'>Dentures & Implants</span>
          </div>
        </div>

        <div id='frame'>
          <a href="">Home</a>
          <a href="">About</a>
          <a href="">Services</a>
          <a href="">Appointment</a>
          <a href="">Gallery</a>
          <a href="">Blogs</a>
        </div>

        <div className='buttons'>
          <button id='book'>Book Now</button>
          <button id='contact'>
            <FaPhoneAlt />
          </button>
        </div>

      </header>

      <section className="home">
        <h1 className="home-title">SmileCraft Dentures <br /> and Implants</h1>
        <div className="home-content">
          <div className="home-left">
            <p>
              We at <strong>SmileCraft Dentures And Implants</strong>
              <br /> are experts in creating the highest quality dental 
              <br />prosthetics, using the latest procedures and 
              <br />techniques. Our care and compassion means we
              <br /> provide excellent service for our patients.
            </p>
            <button className="btn-primary">Book An Appointment</button>
          </div>

          <div className="home-center">
            <img src={tooth2} alt="Dental Prosthetic" id="main-tooth-img" />
          </div>

          <div className="home-right">
            <div className="services-grid">
              <button>General Dentistry</button>
              <button>Orthodontics</button>
              <button>Periodontics</button>
              <button>Endodontics</button>
              <button>Pediatric Dentistry</button>
              <button>Cosmetic Dentistry</button>
            </div>
            <a href="#more" className="more-link">... and much more!</a>
          </div>
        </div>
      </section> 
      </>
  )
}

export default Home