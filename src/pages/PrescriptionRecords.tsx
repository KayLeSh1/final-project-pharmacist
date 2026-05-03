/*
  Name: K'Yanna Washington
  Assignment: Final Project - Pharmacist App

  Purpose:
  This component allows users to:
  - View prescription records
  - Add new prescriptions
  - Remove prescriptions

  It uses React state to store and update data dynamically.
*/

import { useState } from "react"; // Import useState hook for managing state
import PageHeader from "../components/PageHeader"; // Import reusable header component
import PrescriptionTable from "../components/PrescriptionTable"; // Import table component

import {
  initialPrescriptions,
  type Prescription,
} from "../data/prescriptions"; // Import starting data and TypeScript type

function PrescriptionRecords() {
  // State to store all prescription records
  const [prescriptions, setPrescriptions] =
    useState<Prescription[]>(initialPrescriptions);

  // State for form input fields
  const [patientName, setPatientName] = useState(""); // Stores patient name input
  const [medication, setMedication] = useState(""); // Stores medication input
  const [dosage, setDosage] = useState(""); // Stores dosage input

  // Adds a new prescription when the form is submitted
  function addPrescription(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); // Prevent page refresh

    // Create a new prescription object
    const newPrescription: Prescription = {
      id: Date.now(), // Unique ID
      patientName,
      medication,
      dosage,
    };

    // Add the new prescription to the current list
    setPrescriptions([...prescriptions, newPrescription]);

    // Clear input fields
    setPatientName("");
    setMedication("");
    setDosage("");
  }

  // Removes a prescription by ID
  function removePrescription(id: number) {
    setPrescriptions(
      prescriptions.filter((prescription) => prescription.id !== id)
    );
  }

  return (
    <main className="container">
      {/* Page title and subtitle */}
      <PageHeader
        title="Prescription Records"
        subtitle="Add and remove temporary prescription records using React state."
      />

      {/* Form for entering prescription information */}
      <form className="record-form" onSubmit={addPrescription}>
        <input
          type="text"
          placeholder="Patient Name"
          value={patientName}
          onChange={(event) => setPatientName(event.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Medication"
          value={medication}
          onChange={(event) => setMedication(event.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Dosage"
          value={dosage}
          onChange={(event) => setDosage(event.target.value)}
          required
        />

        <button type="submit">Add Prescription</button>
      </form>

      {/* Display prescription records in a table */}
      <PrescriptionTable
        prescriptions={prescriptions}
        onRemovePrescription={removePrescription}
      />
    </main>
  );
}

export default PrescriptionRecords;