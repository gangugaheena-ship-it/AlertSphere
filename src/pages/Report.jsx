import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState } from "react";

function Report() {
  const [location, setLocation] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [image, setImage] = useState(null);

  const getLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation(
          `${position.coords.latitude}, ${position.coords.longitude}`
        );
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
        <h1>Report an Incident</h1>

        <div className="report-container">

          <input
            type="text"
            placeholder="Incident Title"
          />

          <select>
            <option>Select Incident Type</option>
            <option>Theft</option>
            <option>Harassment</option>
            <option>Assault</option>
            <option>Suspicious Activity</option>
            <option>Other</option>
          </select>

          <textarea
            placeholder="Describe the incident..."
          ></textarea>

          <input
            type="text"
            value={location}
            placeholder="Location"
            readOnly
          />

          <button
            type="button"
            onClick={getLocation}
          >
            📍 Use My Current Location
          </button>

          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
            setImage(URL.createObjectURL(e.target.files[0]))
             }
           />
           {image && (
           <img
            src={image}
            alt="Preview"
           className="image-preview"
           />
          )}

          <button
            onClick={() => setSubmitted(true)}
          >
            Submit Report
          </button>

          {submitted && (
            <div className="success-message">
              ✅ Report Submitted Successfully
              <br />
              Incident ID: ALR-2026-001
            </div>
          )}

        </div>
      </div>
      <Footer />
    </>
  );
}

export default Report;