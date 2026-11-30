import { type Shift, type Employee } from '../data/mockData';
import { CalendarDays } from 'lucide-react';

type UpcomingShiftsProps = {
  shifts: Shift[];
  employees: Employee[];
};

export default function UpcomingShifts({ shifts, employees }: UpcomingShiftsProps) {
  const now = new Date();

  const visibleShifts = [...shifts]
    .filter((shift) => {
      const shiftEnd = new Date(`${shift.date}T${shift.endTime}`);
      return shiftEnd >= now;
    })
    .sort((a, b) => {
      const dateTimeA = `${a.date}T${a.startTime}`;
      const dateTimeB = `${b.date}T${b.startTime}`;

      return dateTimeA.localeCompare(dateTimeB);
    });

  return (
    <div className="shift-list">
      {visibleShifts.map((shift) => {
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
  );
}
