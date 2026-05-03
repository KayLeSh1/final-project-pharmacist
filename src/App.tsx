/*
  Name: K'Yanna Washington
  Assignment: Final Project - Pharmacist App

  Purpose:
  This file controls the main layout of the application.
  It also defines the routes that connect each page to the navigation links.
*/

// Import routing components from React Router.
import { Routes, Route } from "react-router-dom";

// Import page components used for each route.
import Home from "./pages/Home";
import MedicineSafety from "./pages/MedicineSafety";
import PrescriptionRecords from "./pages/PrescriptionRecords";
import Contact from "./pages/Contact";

// Import the navigation bar that appears on every page.
import Navbar from "./components/Navbar";

// Define the main App component.
function App() {
  return (
    <>
      {/* Display the navigation bar on every page. */}
      <Navbar />

      {/* Define the routes for each page in the application. */}
      <Routes>
        {/* Home page route. */}
        <Route path="/" element={<Home />} />

        {/* Medicine Safety page route. */}
        <Route path="/safety" element={<MedicineSafety />} />

        {/* Prescription Records page route. */}
        <Route path="/records" element={<PrescriptionRecords />} />

        {/* Contact page route. */}
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}

// Export the App component so it can be used in main.tsx.
export default App;