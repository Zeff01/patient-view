'use client';

import { useState, useEffect } from 'react';
import PatientList from '@/components/PatientList';
import PatientCases from '@/components/PatientCases';
import { ClinikoPatient, ClinikoPatientCase } from '@/types/cliniko';

export default function HomePage() {
  const [patients, setPatients] = useState<ClinikoPatient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<ClinikoPatient | null>(null);
  const [cases, setCases] = useState<ClinikoPatientCase[]>([]);
  const [isPatientsLoading, setIsPatientsLoading] = useState(true);
  const [isCasesLoading, setIsCasesLoading] = useState(false);
  const [patientsError, setPatientsError] = useState<string | null>(null);
  const [casesError, setCasesError] = useState<string | null>(null);

  // Fetch patients on mount
  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      setIsPatientsLoading(true);
      setPatientsError(null);

      const response = await fetch('/api/patients');
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to fetch patients');
      }

      setPatients(data.data);
    } catch (error) {
      setPatientsError(
        error instanceof Error ? error.message : 'Failed to fetch patients'
      );
    } finally {
      setIsPatientsLoading(false);
    }
  };

  const handlePatientSelect = async (patientId: string) => {
    const patient = patients.find((p) => p.id === patientId);

    if (!patient) {
      return;
    }

    setSelectedPatient(patient);
    setCases([]);
    setCasesError(null);

    try {
      setIsCasesLoading(true);

      const response = await fetch(`/api/patients/${patientId}/cases`);
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to fetch cases');
      }

      setCases(data.data);
    } catch (error) {
      setCasesError(
        error instanceof Error ? error.message : 'Failed to fetch cases'
      );
    } finally {
      setIsCasesLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Patient View</h1>
      </header>

      <main className="app-main">
        {patientsError && (
          <div className="error-banner">
            <p>{patientsError}</p>
            <button onClick={fetchPatients}>Retry</button>
          </div>
        )}

        <div className="split-layout">
          <div className="left-panel">
            <PatientList
              patients={patients}
              selectedPatientId={selectedPatient?.id || null}
              onPatientSelect={handlePatientSelect}
              isLoading={isPatientsLoading}
            />
          </div>

          <div className="right-panel">
            <PatientCases
              patient={selectedPatient}
              cases={cases}
              isLoading={isCasesLoading}
              error={casesError}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
