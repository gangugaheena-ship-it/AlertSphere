import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <div className="hero">
        <h1>Stay Safe. Stay Alert.</h1>

        <p>
          Monitor crime-prone areas, report incidents,
          access emergency assistance, and stay informed
          with AlertSphere's public safety platform.
        </p>

        <div className="hero-buttons">
          <Link to="/report">
            <button>Report Incident</button>
          </Link>

          <Link to="/safetymap">
            <button className="secondary-btn">
              View Safety Map
            </button>
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="features">

        <div className="card">
          <h3>🗺️ Safety Map</h3>
          <p>
            View unsafe areas, police stations,
            and nearby hospitals.
          </p>
        </div>

        <div className="card">
          <h3>🚨 Report Incident</h3>
          <p>
            Report crimes and suspicious activities
            quickly and efficiently.
          </p>
        </div>

        <div className="card">
          <h3>📍 Live Location</h3>
          <p>
            Share your location instantly during
            emergencies.
          </p>
        </div>

        <div className="card">
          <h3>🚔 Emergency Support</h3>
          <p>
            Access emergency contacts and nearby
            response services.
          </p>
        </div>

      </div>

      {/* Emergency Contacts */}
      <div className="emergency-section">

        <h2>Emergency Contacts</h2>

        <div className="emergency-grid">

          <div className="emergency-card">
            <h3>🚔 Police</h3>
            <p>100</p>
          </div>

          <div className="emergency-card">
            <h3>🚑 Ambulance</h3>
            <p>108</p>
          </div>

          <div className="emergency-card">
            <h3>🔥 Fire Service</h3>
            <p>101</p>
          </div>

          <div className="emergency-card">
            <h3>👩 Women's Helpline</h3>
            <p>181</p>
          </div>

        </div>
      </div>

      {/* Statistics */}
      <div className="stats-section">

        <div className="stat-card">
          <h2>25+</h2>
          <p>Crime Reports</p>
        </div>

        <div className="stat-card">
          <h2>10+</h2>
          <p>Police Stations</p>
        </div>

        <div className="stat-card">
          <h2>15+</h2>
          <p>Hospitals</p>
        </div>

        <div className="stat-card">
          <h2>500+</h2>
          <p>Users Protected</p>
        </div>

      </div>

      {/* Why Choose AlertSphere */}
      <div className="why-section">

        <h2>Why Choose AlertSphere?</h2>

        <div className="why-grid">

          <div className="why-card">
            <h3>🗺️ Safety Awareness</h3>
            <p>
              Identify unsafe locations and nearby
              emergency services instantly.
            </p>
          </div>

          <div className="why-card">
            <h3>🚨 Fast Reporting</h3>
            <p>
              Submit incident reports with evidence
              and location information.
            </p>
          </div>

          <div className="why-card">
            <h3>📍 Emergency Response</h3>
            <p>
              Share live location and access
              emergency services quickly.
            </p>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}

export default Home;