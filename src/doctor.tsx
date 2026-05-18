import doctor from './assets/doctor.png';
import smile from './assets/smile.png';
import icon from './assets/doctor1.1.png'; 
import './doctor.css';

function Doctor() {
    return (
        <section id="doctor-section" className="doctor-section">
            <div className="doctor-left">
                <h3>Meet Dr.</h3>
                <h1>Mikhail Govshievich LD</h1>
                
                <p>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry...
                </p>
                <p>
                    It has survived not only five centuries, but also the leap into electronic typesetting...
                </p>
                <p>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry...
                </p>

                <button className="read-more-btn">Read More</button>
            </div>

            <div className="doctor-right">
                <div className="review-card">
                    <div className="floating-icon">
                        <img src={icon} alt="icon" />
                    </div>
                    <span className="percent-text">+25.5%</span>
                    <p>
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                    </p>
                    <div className="progress-bar">
                        <div className="progress-fill"></div>
                    </div>
                </div>

                <img src={smile} alt="Smile" className="smile-img" />

                
                <div className="client-card">
                    <div className="circle">9.8</div>
                    <div className="client-text">
                        <h5>Overall Clients Rate</h5>
                        <span>More than 15k reviews</span>
                    </div>
                </div>

                <img src={doctor} alt="Doctor" className="doctor-img" />
            </div>
        </section>
    );
}

export default Doctor;