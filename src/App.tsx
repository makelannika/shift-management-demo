import { useState } from 'react';

import Sidebar from './components/Sidebar';
import Header from './components/Header';

import Dashboard from './pages/Dashboard';

import { employees, initialShifts } from './data/mockData';

const pageTitles: Record<string, string> = {
  dashboard: 'Yleiskatsaus',
  shifts: 'Työvuorot',
  absences: 'Poissaolot',
};

export default function App() {
  const [activeUser, setActiveUser] = useState(employees[0]);
  const [activePage, setActivePage] = useState('dashboard');

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      <main className="main-content">
        <Header title={pageTitles[activePage]} user={activeUser} setActiveUser={setActiveUser} />

        <div className="page-content">
          {activePage === 'dashboard' && (
            <Dashboard
              user={activeUser}
              shifts={initialShifts}
              employees={employees}
              setActivePage={setActivePage}
            />
          )}

          {activePage !== 'dashboard' && (
            <section className="content-card placeholder-card"></section>
          )}
        </div>
      </main>
    </div>
  );
}
