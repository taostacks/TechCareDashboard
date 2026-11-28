const PATIENTS_API_URL =
  import.meta.env.VITE_PATIENTS_API_URL ??
  'https://fedskillstest.coalitiontechnologies.workers.dev';
const API_USERNAME = import.meta.env.VITE_PATIENTS_API_USERNAME ?? 'coalition';
const API_PASSWORD = import.meta.env.VITE_PATIENTS_API_PASSWORD ?? 'skills-test';

export async function fetchPatients(signal) {
  const credentials = btoa(`${API_USERNAME}:${API_PASSWORD}`);
  const response = await fetch(PATIENTS_API_URL, {
    headers: {
      Authorization: `Basic ${credentials}`,
      Accept: 'application/json',
    },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Patient request failed (${response.status}).`);
  }

  const patients = await response.json();
  if (!Array.isArray(patients)) {
    throw new Error('The patient service returned an invalid response.');
  }

  return patients;
  
}
