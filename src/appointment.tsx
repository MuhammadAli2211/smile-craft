import phone from "./assets/phone.png";
import email from "./assets/message.png";
import location from "./assets/location.png";
import clock from "./assets/clock.png";
import "./appointment.css";

function Appointment() {
  return (
    <>
    <section id="appointment-section" className="appointment-section">
      
      <div className="appointment-left">
        <h3>Get in Touch</h3>

        <h2>
          We are always ready to help
          <br />
          you and answer your questions
        </h2>

        <p>
          Whether you have a question, a suggestion, or just want to say
          hello, this is the place to do it. Please fill out the form below
          with your details and message, and we'll get back to you as soon as
          possible.
        </p>

        {/* Contact Info 2x2 Grid */}
        <div className="contact-info">
          
          <div className="info-box">
            <img src={phone} alt="Phone" />
            <span>503-380-7306</span>
          </div>

          <div className="info-box">
            <img src={email} alt="Email" />
            <span>smilecraft@gmail.com</span>
          </div>

          <div className="info-box">
            <img src={location} alt="Location" />
            <span>
              9045 S.W. Barbur Blvd, Suite 117 Portland, OR, 97219
            </span>
          </div>

          <div className="info-box">
            <img src={clock} alt="Clock" />
            <span>By Appointment Only</span>
          </div>

        </div>

  <div className="map-container">
  <iframe
    src="https://www.google.com/maps?q=24.866468,67.0460133&z=16&output=embed"
    width="100%"
    height="220"
    style={{ border: 0, borderRadius: "16px" }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    title="Google Map Location"
  ></iframe>
</div>
    </div>

      <div className="appointment-right">
        <form className="appointment-form">
          <h2>Book An <span>Appointment</span></h2>

          <div className="form-group">
            <label>Full Name</label>
            <input type="text" placeholder="Your Name" />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="Your Email" />
          </div>

          <div className="form-group">
            <label>Service</label>
            <select>
              <option>Select Service</option>
              <option>Dental Checkup</option>
              <option>Teeth Whitening</option>
              <option>Root Canal</option>
            </select>
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea placeholder="Enter your message here..." rows={4}></textarea>
          </div>

          <button type="submit">Submit</button>
        </form>
      </div>
    </section>

    <div className="moving-text">
        <h1>+  Smile Craft  +  Smile Craft  +  Smile Craft   +  Smile Craft  +  Smile Craft   +  Smile Craft</h1>
      </div>

    </>
    
  );
}

export default Appointment;