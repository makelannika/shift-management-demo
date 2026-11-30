import { useState, useEffect } from 'react';

import Sidebar from './components/Sidebar';
import Header from './components/Header';

import Dashboard from './pages/Dashboard';
import Absences from './pages/Absences';

import { saveData, loadData } from './utils/storage';

import { employees, initialShifts, initialAbsences } from './data/mockData';

const pageTitles: Record<string, string> = {
  dashboard: 'Yleiskatsaus',
  shifts: 'Työvuorot',
  absences: 'Poissaolot',
};

export default function App() {
  const [activeUser, setActiveUser] = useState(employees[0]);
  const [activePage, setActivePage] = useState(() => loadData('activePage', 'dashboard'));
  const [shifts, setShifts] = useState(() => loadData('kotova-shifts', initialShifts));
  const [absences, setAbsences] = useState(() => loadData('kotova-absences', initialAbsences));

  useEffect(() => {
    saveData('activePage', activePage);
  }, [activePage]);

  useEffect(() => {
    saveData('kotova-shifts', shifts);
  }, [shifts]);

  useEffect(() => {
    saveData('kotova-absences', absences);
  }, [absences]);

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      <main className="main-content">
        <Header title={pageTitles[activePage]} user={activeUser} setActiveUser={setActiveUser} />

        <div className="page-content">
          {activePage === 'dashboard' && (
            <Dashboard
              user={activeUser}
              shifts={shifts}
              employees={employees}
              absences={absences}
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
        </div>
      </main>
    </div>
  );
}
