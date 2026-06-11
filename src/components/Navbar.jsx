import { NavLink } from "react-router-dom";
function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
         🚨 AlertSphere
      </div>

      <ul className="nav-links">
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/safetymap">Safety Map</NavLink></li>
        <li><NavLink to="/report">Report</NavLink></li>
        <li><NavLink to="/emergency">Emergency</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
        <li><NavLink to="/contact">Contact</NavLink></li>
      </ul>
    </nav>  
  );
}

export default Navbar;