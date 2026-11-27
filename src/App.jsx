import { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

import './App.css'
import Nav from './components/Nav';
import AsideSection from './components/AsideSection';
import MainSection from './components/MainSection';
import { fetchPatients } from './services/patients';

function App() {
  const [patients, setPatients] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(3);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadPatients() {
      try {
        const data = await fetchPatients(controller.signal);
        setPatients(data);
        setSelectedIndex(data.length > 3 ? 3 : 0);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(requestError.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadPatients();
    return () => controller.abort();
  }, []);

  const selectedPatient = patients[selectedIndex] ?? null;

  return (
    <div className="container__dashboard">
      <Nav />
      {error && <p className="dashboard_state error" role="alert">{error}</p>}
      <div className="container-fluid bottom_section">
        <AsideSection
          patients={patients}
          selectedIndex={selectedIndex}
          onSelect={setSelectedIndex}
          isLoading={isLoading}
        />
        <MainSection
          patient={selectedPatient}
          isLoading={isLoading}
        />
      </div>
    </div>
  )
}

export default App
