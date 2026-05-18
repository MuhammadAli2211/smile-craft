  import beforeImg from "./assets/before.png";
import afterImg from "./assets/after.png";
import user1 from "./assets/p1.png";
import user2 from "./assets/p2.png";
import { useState } from "react";
import "./testimonial.css";

function Compare() {
  const [side, setSide] = useState("right");

  return (
  <section id="compare-section" className="compare-section">

    
    <div className="compare-box">
      <div className={`image-side left ${side === "left" ? "active" : ""}`}>
        <img src={beforeImg} alt="Before" />
      </div>

      <div className={`image-side right ${side === "right" ? "active" : ""}`}>
        <img src={afterImg} alt="After" />
      </div>

      <div className="buttons">
        <button onClick={() => setSide("left")}>❮</button>
        <button onClick={() => setSide("right")}>❯</button>
      </div>
    </div>

    
    <div className="testimonial-header">
      <div className="header-left">
        <span className="subtitle">Testimonials</span>
        <h2>
          What Our Patients Say About <br />
          Our Dental Clinic
        </h2>
      </div>

      <div className="header-right">
        <button className="nav-btn">←</button>
        <button className="nav-btn">→</button>
      </div>
    </div>


    <div className="testimonial-grid">

      <div className="testimonial-card">
        <div className="quote-icon">“</div>
        <p>
          Lorem Ipsum is simply dummy text of the printing and
          typesetting industry.
        </p>
        <div className="user-info">
          <img src={user1} alt="Cameron" />
          <div>
            <span className="label">Patient of Clinic</span>
            <h3>Cameron Williamson</h3>
          </div>
        </div>
      </div>

      <div className="testimonial-card">
        <div className="quote-icon">“</div>
        <p>
          Lorem Ipsum is simply dummy text of the printing and
          typesetting industry.
        </p>
        <div className="user-info">
          <img src={user2} alt="Kathryn" />
          <div>
            <span className="label">Patient of Clinic</span>
            <h3>Kathryn Murphy</h3>
          </div>
        </div>
      </div>

    </div>
  </section>
);
}
export default Compare;