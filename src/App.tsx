import { useState, useEffect } from 'react';

import Sidebar from './components/Sidebar';
import Header from './components/Header';

import Dashboard from './pages/Dashboard';
import Shifts from './pages/Shifts';
import Absences from './pages/Absences';
import Replacements from './pages/Replacements';

import { saveData, loadData } from './utils/storage';

import { type Employee, type Shift, type Absence, type Application } from './data/mockData';
import { employees, initialShifts, initialAbsences, initialApplications } from './data/mockData';

const pageTitles: Record<string, string> = {
  dashboard: 'Yleiskatsaus',
  shifts: 'Työvuorot',
  absences: 'Poissaolot',
  replacements: 'Sijaisuudet',
};

export default function App() {
  const [activeUser, setActiveUser] = useState<Employee>(() =>
    loadData('activeUser', employees[0]),
  );
  const [activePage, setActivePage] = useState<string>(() => loadData('activePage', 'dashboard'));
  const [shifts, setShifts] = useState<Shift[]>(() => loadData('shifts', initialShifts));
  const [absences, setAbsences] = useState<Absence[]>(() => loadData('absences', initialAbsences));
  const [applications, setApplications] = useState<Application[]>(() =>
    loadData('applications', initialApplications),
  );

  useEffect(() => {
    saveData('activeUser', activeUser);
  }, [activeUser]);

  useEffect(() => {
    saveData('activePage', activePage);
  }, [activePage]);

  useEffect(() => {
    saveData('shifts', shifts);
  }, [shifts]);

  useEffect(() => {
    saveData('absences', absences);
  }, [absences]);

  useEffect(() => {
    saveData('applications', applications);
  }, [applications]);

  function resetData() {
    const confirmed = window.confirm('Haluatko palauttaa sovelluksen alkuperäisen testitilan?');

    if (!confirmed) return;

    setActiveUser(employees[0]);
    setActivePage('dashboard');
    setShifts([...initialShifts]);
    setAbsences([...initialAbsences]);
    setApplications([...initialApplications]);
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

          {activePage === 'shifts' && <Shifts />}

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
    </div>
  );
}
