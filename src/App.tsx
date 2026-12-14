import { Analytics } from '@vercel/analytics/react';
import { useState, useEffect } from 'react';

import Sidebar from './components/Sidebar';
import Header from './components/Header';

import Dashboard from './pages/Dashboard';
import Absences from './pages/Absences';
import Replacements from './pages/Replacements';

import { saveData, loadData } from './utils/storage';

import {
  type Employee,
  type Shift,
  type Absence,
  type Application,
  employees,
  createDemoData,
} from './data/mockData';

const pageTitles: Record<string, string> = {
  dashboard: 'Yleiskatsaus',
  absences: 'Poissaolot',
  replacements: 'Sijaisuudet',
};

export default function App() {
  const [initialDemoData] = useState(() => createDemoData());
  const [activeUser, setActiveUser] = useState<Employee>(() =>
    loadData('activeUser', employees[0]),
  );
  const [activePage, setActivePage] = useState<string>(() => loadData('activePage', 'dashboard'));
  const [shifts, setShifts] = useState<Shift[]>(() =>
    loadData('shifts-v2', initialDemoData.shifts),
  );
  const [absences, setAbsences] = useState<Absence[]>(() =>
    loadData('absences-v2', initialDemoData.absences),
  );
  const [applications, setApplications] = useState<Application[]>(() =>
    loadData('applications-v2', initialDemoData.applications),
  );

  useEffect(() => {
    saveData('activeUser', activeUser);
  }, [activeUser]);

  useEffect(() => {
    saveData('activePage', activePage);
  }, [activePage]);

  useEffect(() => {
    saveData('shifts-v2', shifts);
  }, [shifts]);

  useEffect(() => {
    saveData('absences-v2', absences);
  }, [absences]);

  useEffect(() => {
    saveData('applications-v2', applications);
  }, [applications]);

  function resetData() {
    const confirmed = window.confirm('Haluatko palauttaa sovelluksen alkuperäisen testitilan?');

    if (!confirmed) return;

    const demoData = createDemoData();

    setActiveUser(employees[0]);
    setActivePage('dashboard');
    setShifts(demoData.shifts);
    setAbsences(demoData.absences);
    setApplications(demoData.applications);
  }

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} onNavigate={setActivePage} onReset={resetData} />

      <main className="main-content">
        <Header
          title={pageTitles[activePage]}
          user={activeUser}
          employees={employees}
          setActiveUser={setActiveUser}
        />

        <div className="page-content">
          {activePage === 'dashboard' && (
            <Dashboard
              user={activeUser}
              shifts={shifts}
              employees={employees}
              absences={absences}
              applications={applications}
              setActivePage={setActivePage}
            />
          )}

          {activePage === 'absences' && (
            <Absences
              user={activeUser}
              shifts={shifts}
              absences={absences}
              employees={employees}
              setAbsences={setAbsences}
              setShifts={setShifts}
            />
          )}

          {activePage === 'replacements' && (
            <Replacements
              user={activeUser}
              employees={employees}
              shifts={shifts}
              absences={absences}
              applications={applications}
              setApplications={setApplications}
              setShifts={setShifts}
            />
          )}
        </div>
      </main>

      <Analytics />
    </div>
  );
}
