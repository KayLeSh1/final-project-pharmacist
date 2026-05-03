/*
  Name: K'Yanna Washington
  Assignment: Final Project - Pharmacist App

  Purpose:
  This page introduces the pharmacist career theme.
  It uses reusable components to display information cards.
*/

// Import reusable page header component.
import PageHeader from "../components/PageHeader";

// Import reusable information card component.
import InfoCard from "../components/InfoCard";

// Define the Home page component.
function Home() {
  return (
    <main className="container">
      {/* Display the main page title and subtitle */}
      <PageHeader
        title="When I Grew Up, I Wanted to Be a Pharmacist"
        subtitle="A React and TypeScript project about medicine safety, prescription records, and helping patients."
      />

      {/* Display pharmacist-related information cards */}
      <section className="card-grid">
        <InfoCard
          icon="💊"
          title="Helping Patients"
          description="Pharmacists help people understand how to safely take their medications."
        />

        <InfoCard
          icon="🧾"
          title="Managing Prescriptions"
          description="Pharmacists review prescription records to make sure medicine information is accurate."
        />

        <InfoCard
          icon="🩺"
          title="Promoting Safety"
          description="Pharmacists support patient safety by checking dosage, allergies, and medication instructions."
        />
      </section>
    </main>
  );
}

// Export the Home page.
export default Home;