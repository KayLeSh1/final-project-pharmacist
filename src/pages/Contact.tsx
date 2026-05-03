/*
  Name: K'Yanna Washington
  Assignment: Final Project - Pharmacist App

  Purpose:
  This page displays the contact form.
  It uses a reusable ContactForm component.
*/

// Import reusable page header component.
import PageHeader from "../components/PageHeader";

// Import contact form component.
import ContactForm from "../components/ContactForm";

// Define the Contact page component.
function Contact() {
  return (
    <main className="container">
      {/* Display page title and subtitle */}
      <PageHeader
        title="Contact the Pharmacy Team"
        subtitle="Use this form to ask a question about medication safety or prescription support."
      />

      {/* Display contact form */}
      <ContactForm />
    </main>
  );
}

// Export the Contact page.
export default Contact;