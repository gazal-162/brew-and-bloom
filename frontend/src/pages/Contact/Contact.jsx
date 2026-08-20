import "./Contact.css";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";

function Contact() {
  return (
    <div className="contact-page">

      <div className="contact-hero">
        <h1>Contact Us</h1>
        <p>We'd love to hear from you.</p>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <h2>Get In Touch</h2>

          <div className="info-card">
            <FaMapMarkerAlt />
            <div>
              <h3>Address</h3>
              <p>Rajbagh, Srinagar, Jammu & Kashmir</p>
            </div>
          </div>

          <div className="info-card">
            <FaPhoneAlt />
            <div>
              <h3>Phone</h3>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="info-card">
            <FaEnvelope />
            <div>
              <h3>Email</h3>
              <p>hello@brewandbloom.com</p>
            </div>
          </div>

          <div className="info-card">
            <FaClock />
            <div>
              <h3>Opening Hours</h3>
              <p>8:00 AM – 10:00 PM</p>
            </div>
          </div>

        </div>

        <div className="contact-form">

          <h2>Send Message</h2>

          <form>

            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Email Address"
            />

            <textarea
              rows="6"
              placeholder="Your Message"
            ></textarea>

            <button>Send Message</button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Contact;