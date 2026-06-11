import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

import L from "leaflet";

import "leaflet/dist/leaflet.css";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

function SafetyMap() {
  return (
    <>
      <Navbar />

      <div className="page-container">
        <h1>Safety Map</h1>

        <p>
          View unsafe areas, nearby police stations,
          and emergency services.
        </p>

        <div className="map-wrapper">
          <input
           type="text"
           placeholder="Search Area..."
           className="search-bar"
          />
          
          <MapContainer
            center={[17.3850, 78.4867]}
            zoom={12}
            style={{ height: "500px", width: "100%" }}
         >
            <TileLayer
              attribution='&copy; OpenStreetMap contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <Marker position={[17.3850, 78.4867]}>
              <Popup>
                🔴 Crime Hotspot
              </Popup>
            </Marker>

            <Marker position={[17.4375, 78.4483]}>
              <Popup>
                🚔 Police Station
              </Popup>
            </Marker>

            <Marker position={[17.4239, 78.4738]}>
              <Popup>
                🏥 Hospital
              </Popup>
            </Marker>

          </MapContainer>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default SafetyMap;