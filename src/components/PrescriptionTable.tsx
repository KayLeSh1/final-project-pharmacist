/*
  Name: K'Yanna Washington
  Assignment: Final Project - Pharmacist App

  Purpose:
  Displays prescription data in a table format.
  Allows users to remove prescriptions using a button.
*/

import type { Prescription } from "../data/prescriptions"; // Import the Prescription type for TypeScript checking

// Define the props this component expects to receive
type PrescriptionTableProps = {
  prescriptions: Prescription[]; // Array of prescription records
  onRemovePrescription: (id: number) => void; // Function used to remove a prescription by ID
};

function PrescriptionTable({
  prescriptions,
  onRemovePrescription,
}: PrescriptionTableProps) {
  return (
    <section className="table-section">
      {/* Section title */}
      <h2>Prescription Records</h2>

      {/* Table for displaying prescription records */}
      <table>
        <thead>
          <tr>
            <th>Patient Name</th>
            <th>Medication</th>
            <th>Dosage</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {/* Loop through each prescription and create a table row */}
          {prescriptions.map((prescription) => (
            <tr key={prescription.id}>
              <td>{prescription.patientName}</td>
              <td>{prescription.medication}</td>
              <td>{prescription.dosage}</td>
              <td>
                {/* Remove button calls the remove function with the selected prescription ID */}
                <button
                  className="delete-button"
                  onClick={() => onRemovePrescription(prescription.id)}
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default PrescriptionTable;