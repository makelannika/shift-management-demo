import { type Shift, type Employee } from '../data/mockData';
import { CalendarDays, ArrowRight } from 'lucide-react';

type UpcomingShiftsProps = {
  shifts: Shift[];
  employees: Employee[];
  setActivePage: (page: string) => void;
};

export default function UpcomingShifts({ shifts, employees, setActivePage }: UpcomingShiftsProps) {
  const upcomingShifts = [...shifts].sort((a, b) => {
    const dateTimeA = `${a.date}T${a.startTime}`;
    const dateTimeB = `${b.date}T${b.startTime}`;

    return dateTimeA.localeCompare(dateTimeB);
  });

  return (
    <section className="content-card">
      <div className="section-heading">
        <div>
          <h3>Seuraavat työvuorot</h3>
        </div>
        <button className="text-button" onClick={() => setActivePage('shifts')}>
          Kaikki vuorot <ArrowRight size={16} />
        </button>
      </div>

      <div className="shift-list">
        {upcomingShifts.map((shift) => {
          const employee = employees.find((item) => item.id === shift.employeeId);

          return (
            <div className="shift-row" key={shift.id}>
              <div className="shift-date">
                <CalendarDays size={18} />
                <span>{shift.date}</span>
              </div>

              <div className="shift-details">
                <strong>{shift.customer}</strong>
                <span>
                  {shift.service} · {shift.address}
                </span>
              </div>

              <div className="shift-time">
                {shift.startTime}–{shift.endTime}
              </div>

              <div className="shift-employee">{employee?.name ?? 'Ei määritetty'}</div>

              <span className={`status status-${shift.status}`}>
                {shift.status === 'assigned'
                  ? 'Vahvistettu'
                  : shift.status === 'open'
                    ? 'Avoin'
                    : 'Täytetty'}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
