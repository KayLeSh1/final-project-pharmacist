/*
  Name: K'Yanna Washington
  Assignment: Final Project - Pharmacist App

  Purpose:
  This component displays reusable information cards.
  It uses props so it can display different content on different pages.
*/

// Define the type for props.
type InfoCardProps = {
  title: string; // Title of the card
  description: string; // Description text
  icon: string; // Icon displayed on the card
};

// Define the InfoCard component.
function InfoCard({ title, description, icon }: InfoCardProps) {
  return (
    <section className="info-card">
      {/* Display icon */}
      <div className="card-icon">{icon}</div>

      {/* Display title */}
      <h2>{title}</h2>

      {/* Display description */}
      <p>{description}</p>
    </section>
  );
}

// Export the component.
export default InfoCard;