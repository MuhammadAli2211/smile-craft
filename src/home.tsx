
import tooth2 from './assets/tooth2.png'
import './home.css'


function Home() {
  return (
    <>
  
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