/*
  Name: K'Yanna Washington
  Assignment: Final Project - Pharmacist App

  Purpose:
  This file stores the Prescription type and starting prescription data.
  The data is used by the Prescription Records page.
*/

// Define the structure of a prescription record.
export type Prescription = {
  id: number; // Unique ID for each prescription
  patientName: string; // Name of the patient
  medication: string; // Name of the medication
  dosage: string; // Dosage amount
};

// Create the starting prescription records.
export const initialPrescriptions: Prescription[] = [
  {
    id: 1,
    patientName: "John Doe",
    medication: "Amoxicillin",
    dosage: "500mg",
  },
  {
    id: 2,
    patientName: "Jane Smith",
    medication: "Ibuprofen",
    dosage: "200mg",
  },
];