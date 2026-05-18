import { useState } from "react";
import "./faq.css";

function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const faqData = [
    {
      question: "Lorem ipsum dolor sit amet consectetur.",
      answer:
        "Lorem ipsum dolor sit amet consectetur. Risus consectetur neque scelerisque."
    },
    {
      question: "Lorem ipsum dolor sit amet consectetur.",
      answer:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus."
    },
    {
      question: "Lorem ipsum dolor sit amet consectetur.",
      answer:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque."
    },
    {
      question: "Lorem ipsum dolor sit amet consectetur.",
      answer:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci."
    }
  ];

  return (
    <section className="faq-section">

      <div className="faq-container">

        <div className="faq-left">
          <p className="faq-small">Frequently Asked Questions</p>
          <h1>Frequently Asked <br /> Questions (FAQs)</h1>
        </div>

        <div className="faq-right">

          {faqData.map((item, index) => (
            <div
              key={index}
              className={`faq-item ${activeIndex === index ? "active" : ""}`}
            >

              <div
                className="faq-question"
                onClick={() =>
                  setActiveIndex(activeIndex === index ? null : index)
                }
              >
                <h3>{item.question}</h3>

                <span className="faq-icon">
                  {activeIndex === index ? "−" : "+"}
                </span>
              </div>

              {activeIndex === index && (
                <p className="faq-answer">
                  {item.answer}
                </p>
              )}

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default FAQ;