/*
  Name: K'Yanna Washington
  Assignment: Final Project - Pharmacist App

  Purpose:
  This component displays a reusable page header.
  It accepts a title and subtitle as props.
*/

// Define the type for props.
type PageHeaderProps = {
  title: string; // Main heading text
  subtitle: string; // Supporting description text
};

// Define the PageHeader component.
function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <header className="page-header">
      {/* Display title */}
      <h1>{title}</h1>

      {/* Display subtitle */}
      <p>{subtitle}</p>
    </header>
  );
}

// Export the component.
export default PageHeader;