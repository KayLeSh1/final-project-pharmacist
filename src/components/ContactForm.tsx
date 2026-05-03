/*
  Name: K'Yanna Washington
  Assignment: Final Project - Pharmacist App

  Purpose:
  This component displays a simple contact form.
  It allows users to enter their name, email, and message.
*/

// Define the ContactForm component.
function ContactForm() {
  return (
    <form className="contact-form">
      {/* Input for user's name */}
      <input type="text" placeholder="Your Name" required />

      {/* Input for user's email */}
      <input type="email" placeholder="Your Email" required />

      {/* Text area for message */}
      <textarea placeholder="Your Message" required></textarea>

      {/* Submit button */}
      <button type="submit">Send Message</button>
    </form>
  );
}

// Export the component.
export default ContactForm;