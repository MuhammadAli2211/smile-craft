import { FaPhoneAlt } from "react-icons/fa";
import tooth from './assets/tooth.png'
function Header() {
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
      
    </>
  )
}

export default Header