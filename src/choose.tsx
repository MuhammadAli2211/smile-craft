import choose from './assets/choose.png';
import choose1 from './assets/choose1.png';
import choose2 from './assets/choose2.png';
import choose3 from './assets/choose3.png';

import './choose.css';

function Choose() {
    return (

        <section id="choose-section" className="choose-section">

            {/* LEFT SIDE */}

            <div className="choose-left">

                <h3>Why Choose Us</h3>

                <h1>
                    Why Patients Trust Our
                    <br />
                    Professional Dental Care
                </h1>

                <p>
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry. Lorem Ipsum has been the industry's
                    standard dummy text ever since the 1500s, when an unknown
                    printer took a galley of type and scrambled it to
                </p>

                <img src={choose} alt="" className="big-tooth" />

            </div>


            <div className="choose-right">

                <div className="choose-card">

                    <div className="card-top">
                        <img src={choose1} alt="" />

                        <h2>
                            Expert <span>Dentists</span>
                        </h2>
                    </div>

                    <p>
                        Lorem ipsum dolor sit amet, consectetur
                        adipiscing elit sed do eiusmod tempor exercitation
                    </p>

                </div>

                <div className="choose-card">

                    <div className="card-top">
                        <img src={choose2} alt="" />

                        <h2>
                            Complete <span>Services</span>
                        </h2>
                    </div>

                    <p>
                        Lorem ipsum dolor sit amet, consectetur
                        adipiscing elit sed do eiusmod tempor exercitation
                    </p>

                </div>

                <div className="choose-card">

                    <div className="card-top">
                        <img src={choose3} alt="" />

                        <h2>
                            Quality <span>Treatment</span>
                        </h2>
                    </div>

                    <p>
                        Lorem ipsum dolor sit amet, consectetur
                        adipiscing elit sed do eiusmod tempor exercitation
                    </p>

                </div>

            </div>

        </section>
    )
}

export default Choose;