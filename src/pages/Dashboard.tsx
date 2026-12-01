import { CalendarDays, Users, AlertCircle, ArrowRight } from 'lucide-react';
import { type Shift, type Employee, type Absence, type Application } from '../data/mockData';
import UpcomingShifts from '../components/UpcomingShifts';

type DashboardProps = {
  user: Employee;
  shifts: Shift[];
  employees: Employee[];
  absences: Absence[];
  applications: Application[];
  setActivePage: (page: string) => void;
};

export default function Dashboard({
  user,
  shifts,
  employees,
  absences,
  applications,
  setActivePage,
}: DashboardProps) {
  const openShifts = shifts.filter((shift) => shift.status === 'open');
  const openApplications = applications.filter((application) => application.status === 'pending');
  const now = new Date();
  const upcomingShifts = [...shifts].filter((shift) => {
    const shiftEnd = new Date(`${shift.date}T${shift.endTime}`);
    return shiftEnd >= now;
  });

  const stats = [
    {
      label: 'Työvuoroja',
      value: upcomingShifts.length,
      icon: CalendarDays,
    },
    {
      label: 'Poissaoloja',
      value: absences.length,
      icon: AlertCircle,
      detail: 'Odottaa hyväksyntää',
    },
    {
      label: 'Avoimia vuoroja',
      value: openShifts.length,
      icon: AlertCircle,
      detail: 'Odottaa sijaista',
    },
    {
      label: 'Avoimia sijaisuushakuja',
      value: openApplications.length,
      icon: Users,
      detail: 'Odottaa vastausta',
    },
  ];

  return (
    <>
      <section className="welcome-section">
        <div>
          <h2>Hei, {user.name.split(' ')[0]}!</h2>
          {user.role === 'supervisor' && <p>Tässä on yhteenveto työvuorojen tilanteesta.</p>}
        </div>
        <span className="date">
          {new Date().toLocaleDateString('fi-FI', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </span>
      </section>
      {user.role === 'supervisor' && (
        <>
          <section className="stats-grid">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <article className="stat-card" key={stat.label}>
                  <div className="stat-top">
                    <span>{stat.label}</span>
                    <div className="stat-icon">
                      <Icon size={20} />
                    </div>
                  </div>
                  <strong className="stat-value">{stat.value}</strong>
                  {stat.detail && <span className="stat-detail">{stat.detail}</span>}
                </article>
              );
            })}
          </section>
        </>
      )}

      <section className="content-card">
        <div className="section-heading">
          <div>
            <h3>Seuraavat työvuorot</h3>
          </div>
          <button className="text-button" onClick={() => setActivePage('shifts')}>
            Kaikki vuorot <ArrowRight size={16} />
          </button>
        </div>

        <UpcomingShifts
          shifts={
            user.role === 'supervisor'
              ? upcomingShifts
              : upcomingShifts.filter((shift) => shift.employeeId === user.id)
          }
          employees={employees}
        />
      </section>
    </>
  );
}
