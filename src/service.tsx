import tooth31 from './assets/tooth 3.1.png';
import tooth32 from './assets/tooth 3.2.png';
import tooth33 from './assets/tooth 3.3.png';
import tooth34 from './assets/tooth 3.4.png';
import './service.css';

function Service() {
    return (
        <section id="service" className="service">
            <div className="service">

            <h2>Our Services</h2>

            <h1>
                DISCOVER OUR SIGNATURE
                <br />
                DENTAL SERVICES
            </h1>

            <div className="service-container">

                <span className="service-card">

                    <img src={tooth31} alt="" />

                    <h4>General Dentistry</h4>

                    <p>
                        We at SmileCraft Dentures & Implants
                        are experts in providing the highest
                        quality dental services.
                    </p>

                    <button>+</button>

                </span>

                <span className="service-card">

                    <img src={tooth32} alt="" />

                    <h4>Cosmetic Dentistry</h4>

                    <p>
                        We at SmileCraft Dentures & Implants
                        are experts in providing the highest
                        quality dental services.
                    </p>

                    <button>+</button>

                </span>

                <span className="service-card">

                    <img src={tooth33} alt="" />

                    <h4>Pediatric Dentistry</h4>

                    <p>
                        We at SmileCraft Dentures & Implants
                        are experts in providing the highest
                        quality dental services.
                    </p>

                    <button>+</button>

                </span>

                <span className="service-card">

                    <img src={tooth34} alt="" />

                    <h4>Restorative Dentistry</h4>

                    <p>
                        We at SmileCraft Dentures & Implants
                        are experts in providing the highest
                        quality dental services.
                    </p>

                    <button>+</button>

                </span>

            </div>

        </div>
        </section>
    )
}

export default Service;