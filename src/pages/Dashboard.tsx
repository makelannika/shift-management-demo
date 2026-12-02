import { type Shift, type Employee, type Absence, type Application } from '../data/mockData';

import UpcomingShifts from '../components/UpcomingShifts';
import WelcomeSection from '../components/WelcomeSection';
import Stats from '../components/Stats';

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
  const now = new Date();
  const upcomingShifts = [...shifts].filter((shift) => {
    const shiftEnd = new Date(`${shift.date}T${shift.endTime}`);
    return shiftEnd >= now;
  });

  return (
    <>
      <WelcomeSection user={user} />

      {user.role === 'supervisor' && (
        <Stats
          upcomingShifts={upcomingShifts}
          absences={absences}
          shifts={shifts}
          applications={applications}
        />
      )}

      <UpcomingShifts
        shifts={
          user.role === 'supervisor'
            ? upcomingShifts
            : upcomingShifts.filter((shift) => shift.employeeId === user.id)
        }
        employees={employees}
        setActivePage={setActivePage}
      />
    </>
  );
}
