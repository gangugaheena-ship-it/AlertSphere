import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState } from "react";

function Emergency() {
  const [location, setLocation] = useState("");
  const [sosSent, setSosSent] = useState(false);

  const handleSOS = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation(
          `${position.coords.latitude}, ${position.coords.longitude}`
        );
        setSosSent(true);
      },
      () => {
        alert("Unable to retrieve location");
      }
    );
  };

  return (
    <>
      <Navbar />

      <div className="page-container">

        <h1>🚨 Emergency Response Center</h1>

        <div className="live-location-card">
          <h2>📍 Live Location Sharing</h2>

          <p>
            Share your current location during emergencies.
          </p>

          {location && (
            <div className="location-box">
              <strong>Current Location:</strong>
              <p>{location}</p>
            </div>
          )}
        </div>

        <div className="sos-section">
          <button
            className="sos-btn"
            onClick={handleSOS}
          >
            SOS
          </button>

          <h2>Emergency SOS</h2>

          <p>
            Send an emergency alert with your live location.
          </p>

          {sosSent && (
            <div className="success-message">
              ✅ SOS Alert Sent Successfully
            </div>
          )}
        </div>

        <div className="contacts-section">

          <h2>Quick Emergency Contacts</h2>

          <div className="contacts-grid">

            <div className="contact-card">
              <h3>🚔 Police</h3>
              <p>100</p>

              <a href="tel:100">
                <button>📞 Call Now</button>
              </a>
            </div>

            <div className="contact-card">
              <h3>🚑 Ambulance</h3>
              <p>108</p>

              <a href="tel:108">
                <button>📞 Call Now</button>
              </a>
            </div>

            <div className="contact-card">
              <h3>🔥 Fire Service</h3>
              <p>101</p>

              <a href="tel:101">
                <button>📞 Call Now</button>
              </a>
            </div>

            <div className="contact-card">
              <h3>👩 Women's Helpline</h3>
              <p>181</p>

              <a href="tel:181">
                <button>📞 Call Now</button>
              </a>
            </div>

          </div>

        </div>

        <div className="nearby-section">

          <h2>Nearby Emergency Services</h2>

          <div className="contacts-grid">

            <div className="contact-card">
              <h3>🚔 Panjagutta Police Station</h3>
              <p>Nearest Police Assistance</p>
            </div>

            <div className="contact-card">
              <h3>🏥 Apollo Hospital</h3>
              <p>Emergency Medical Care</p>
            </div>

            <div className="contact-card">
              <h3>🚔 Begumpet Police Station</h3>
              <p>24/7 Service</p>
            </div>

            <div className="contact-card">
              <h3>🏥 Yashoda Hospital</h3>
              <p>Trauma & Emergency Unit</p>
            </div>

          </div>

        </div>

        <div className="tips-card">

          <h2>⚠ Safety Tips</h2>

          <ul>
            <li>Stay in well-lit public areas.</li>
            <li>Share your location with trusted contacts.</li>
            <li>Call emergency services immediately.</li>
            <li>Avoid isolated places at night.</li>
            <li>Report suspicious activities quickly.</li>
          </ul>

        </div>

      </div>
      <Footer />
    </>
  );
}

export default Emergency;