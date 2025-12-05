'use client';

import { ClinikoPatient } from '@/types/cliniko';

interface PatientListProps {
  patients: ClinikoPatient[];
  selectedPatientId: string | null;
  onPatientSelect: (patientId: string) => void;
  isLoading: boolean;
}

export default function PatientList({
  patients,
  selectedPatientId,
  onPatientSelect,
  isLoading,
}: PatientListProps) {
  if (isLoading) {
    return (
      <div className="patient-list">
        <div className="patient-list-header">
          <h2>Patients</h2>
        </div>
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading patients...</p>
        </div>
      </div>
    );
  }

  if (patients.length === 0) {
    return (
      <div className="patient-list">
        <div className="patient-list-header">
          <h2>Patients</h2>
        </div>
        <div className="empty-state">
          <p>No patients found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="patient-list">
      <div className="patient-list-header">
        <h2>Patients</h2>
        <span className="patient-count">{patients.length} total</span>
      </div>
      <div className="patient-list-items">
        {patients.map((patient) => (
          <div
            key={patient.id}
            className={`patient-item ${selectedPatientId === patient.id ? 'selected' : ''}`}
            onClick={() => onPatientSelect(patient.id)}
          >
            <div className="patient-name">
              {patient.first_name} {patient.last_name}
            </div>
            {patient.email && (
              <div className="patient-detail">
                <span className="label">Email:</span> {patient.email}
              </div>
            )}
            {patient.patient_phone_numbers && patient.patient_phone_numbers.length > 0 && (
              <div className="patient-detail">
                <span className="label">Phone:</span> {patient.patient_phone_numbers[0].number}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
