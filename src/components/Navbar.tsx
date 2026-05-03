/*
  Name: K'Yanna Washington
  Assignment: Final Project - Pharmacist App

  Purpose:
  This component displays the navigation bar.
  It allows users to move between different pages using links.
*/

// Import NavLink for navigation between routes.
import { NavLink } from "react-router-dom";

// Define the Navbar component.
function Navbar() {
  return (
    <nav className="navbar">
      {/* App title/logo */}
      <div className="logo">💊 Future Pharmacist</div>

      {/* Navigation links */}
      <div className="nav-links">
        {/* Each NavLink connects to a different page route */}
        <NavLink to="/">Home</NavLink>
        <NavLink to="/safety">Medicine Safety</NavLink>
        <NavLink to="/records">Prescription Records</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>
    </nav>
  );
}

// Export the component for use in App.tsx.
export default Navbar;