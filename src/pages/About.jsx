import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
function About() {
  return (
    <>
      <Navbar />

      <div className="page-container">
        <h1>About AlertSphere</h1>

        <div className="about-card">
          <h2>Our Mission</h2>

          <p>
            AlertSphere is a public safety platform
            designed to help citizens identify unsafe
            areas, report incidents, access emergency
            services, and improve community awareness.
          </p>

          <h2>Problem Statement</h2>

          <p>
            Many people are unaware of nearby crime
            hotspots and emergency resources.
            AlertSphere provides a centralized platform
            for safety awareness and rapid reporting.
          </p>

          <h2>Key Features</h2>

          <ul>
            <li>Crime Alert Map</li>
            <li>Incident Reporting</li>
            <li>Emergency Assistance</li>
            <li>Live Location Sharing</li>
            <li>Nearby Hospitals & Police Stations</li>
          </ul>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default About;