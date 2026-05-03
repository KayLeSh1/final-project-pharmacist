/*
  Name: K'Yanna Washington
  Assignment: Final Project - Pharmacist App

  Purpose:
  This page displays medicine safety information.
  It explains safe medication habits using reusable cards.
*/

// Import reusable page header component.
import PageHeader from "../components/PageHeader";

// Import reusable information card component.
import InfoCard from "../components/InfoCard";

// Define the MedicineSafety page component.
function MedicineSafety() {
  return (
    <main className="container">
      {/* Display the page title and subtitle */}
      <PageHeader
        title="Medicine Safety"
        subtitle="Important guidelines for taking medications safely."
      />

      {/* Display safety information cards */}
      <section className="card-grid">
        <InfoCard
          icon="⏰"
          title="Follow Dosage Instructions"
          description="Always take the correct dose at the right time as prescribed."
        />

        <InfoCard
          icon="⚠️"
          title="Avoid Mixing Medications"
          description="Some medications can interact negatively with each other."
        />

        <InfoCard
          icon="📋"
          title="Read Labels Carefully"
          description="Always review medication labels for instructions and warnings."
        />
      </section>
    </main>
  );
}

// Export the MedicineSafety page.
export default MedicineSafety;