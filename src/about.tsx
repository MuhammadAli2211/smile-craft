import p1 from "./assets/p1.png";
import p2 from "./assets/p2.png";
import "./about.css";

function About() {
    return (
        <section id="about-section" className="about-section">

            <div className="about-card">

                <div className="about-image left-img">
                    <img src={p1} alt="Patient" />
                </div>

                <div className="about-content">
                    <h4>About Us</h4>

                    <h2>
                        Hand Crafted <span>Dental Prosthetics</span>
                    </h2>

                    <p>
                        We at AboutSmile Dentures & Implants are experts in
                        creating the highest quality dental prosthetics using
                        the latest procedures and techniques.
                    </p>

                    <button>Read More</button>
                </div>

                <div className="about-image right-img">
                    <img src={p2} alt="Doctor" />
                </div>

            </div>

        </section>
    );
}

export default About;