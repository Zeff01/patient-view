'use client';

import { useState, useEffect } from 'react';
import { ClinikoPatient, ClinikoPatientCase } from '@/types/cliniko';

interface PatientCasesProps {
  patient: ClinikoPatient | null;
  cases: ClinikoPatientCase[];
  isLoading: boolean;
  error: string | null;
}

export default function PatientCases({
  patient,
  cases,
  isLoading,
  error,
}: PatientCasesProps) {
  const [selectedCaseIndex, setSelectedCaseIndex] = useState(0);

  // Reset selected case index when cases change
  useEffect(() => {
    setSelectedCaseIndex(0);
  }, [cases]);

  if (!patient) {
    return (
      <div className="patient-cases">
        <div className="empty-state">
          <p>Select a patient to view their cases</p>
        </div>
      </div>
    );
  }

  const phoneNumber = patient.patient_phone_numbers?.[0]?.number || null;
  const address = [
    patient.address_1,
    patient.city,
    patient.state,
    patient.post_code,
  ].filter(Boolean).join(', ');

  return (
    <div className="patient-cases">
      <div className="patient-cases-header">
        <div className="patient-header-top">
          <h2 className="patient-name">
            {patient.first_name} {patient.last_name}
          </h2>
          {patient.date_of_birth && (
            <div className="patient-dob">
              <span className="dob-label">Born</span>
              <span className="dob-value">{new Date(patient.date_of_birth).toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
            </div>
          )}
        </div>
        <div className="patient-info-grid">
          {patient.email && (
            <div className="info-item">
              <svg className="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              <span className="info-value">{patient.email}</span>
            </div>
          )}
          {phoneNumber && (
            <div className="info-item">
              <svg className="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
              </svg>
              <span className="info-value">{phoneNumber}</span>
            </div>
          )}
          {address && (
            <div className="info-item info-item-full">
              <svg className="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span className="info-value">{address}</span>
            </div>
          )}
        </div>
      </div>

      <div className="cases-section">
        <div className="cases-header">
          <h3>Cases</h3>
          {!isLoading && !error && cases.length > 1 && (
            <div className="case-navigation">
              <button
                onClick={() => setSelectedCaseIndex(Math.max(0, selectedCaseIndex - 1))}
                disabled={selectedCaseIndex === 0}
                className="nav-button"
              >
                ← Previous
              </button>
              <span className="case-counter">
                {selectedCaseIndex + 1} of {cases.length}
              </span>
              <button
                onClick={() => setSelectedCaseIndex(Math.min(cases.length - 1, selectedCaseIndex + 1))}
                disabled={selectedCaseIndex === cases.length - 1}
                className="nav-button"
              >
                Next →
              </button>
            </div>
          )}
        </div>

        {isLoading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading cases...</p>
          </div>
        )}

        {error && !isLoading && (
          <div className="error-state">
            <p>{error}</p>
          </div>
        )}

        {!isLoading && !error && cases.length === 0 && (
          <div className="empty-state">
            <p>No cases found for this patient</p>
          </div>
        )}

        {!isLoading && !error && cases.length > 0 && (
          <div className="case-display">
            <div key={cases[selectedCaseIndex].id} className="case-item">
              <div className="case-header">
                <span className="case-number">Case {selectedCaseIndex + 1}</span>
                <span className={`case-status ${cases[selectedCaseIndex].closed ? 'status-closed' : 'status-open'}`}>
                  {cases[selectedCaseIndex].closed ? 'CLOSED' : 'OPEN'}
                </span>
              </div>
              <div className="case-name">{cases[selectedCaseIndex].name}</div>
              {cases[selectedCaseIndex].notes && (
                <div className="case-description">{cases[selectedCaseIndex].notes}</div>
              )}
              {cases[selectedCaseIndex].max_sessions && (
                <div className="case-detail">
                  <span className="label">Max Sessions:</span> {cases[selectedCaseIndex].max_sessions}
                </div>
              )}
              <div className="case-dates">
                <div className="case-date">
                  <span className="label">Created:</span>
                  <span>{new Date(cases[selectedCaseIndex].created_at).toLocaleDateString()}</span>
                </div>
                {cases[selectedCaseIndex].closed_at && (
                  <div className="case-date">
                    <span className="label">Closed:</span>
                    <span>{new Date(cases[selectedCaseIndex].closed_at).toLocaleDateString()}</span>
                  </div>
                )}
                {cases[selectedCaseIndex].issue_date && (
                  <div className="case-date">
                    <span className="label">Issue Date:</span>
                    <span>{new Date(cases[selectedCaseIndex].issue_date).toLocaleDateString()}</span>
                  </div>
                )}
                {cases[selectedCaseIndex].expiry_date && (
                  <div className="case-date">
                    <span className="label">Expiry Date:</span>
                    <span>{new Date(cases[selectedCaseIndex].expiry_date).toLocaleDateString()}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
