import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
function Contact() {
  return (
    <>
      <Navbar />

      <div className="page-container">
        <h1>Contact Us</h1>

        <div className="contact-container">

          <div className="contact-info">
            <h2>Get In Touch</h2>

            <p>📧 alertsphere@gmail.com</p>

            <p>📞 +91 93467 *****</p>

            <p>📍 Hyderabad, Telangana</p>
          </div>

          <div className="contact-form">

            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Your Email"
            />

            <textarea
              placeholder="Your Message"
            ></textarea>

            <button>
              Send Message
            </button>

          </div>

        </div>
      </div>
      <Footer />
    </>
  );
}

export default Contact;