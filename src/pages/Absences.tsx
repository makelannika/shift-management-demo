import { type Dispatch, type SetStateAction } from 'react';

import AbsenceForm from '../components/AbsenceForm';
import AbsenceList from '../components/AbsenceList';

import type { Absence, Employee, Shift } from '../data/mockData';

type AbsencesProps = {
  user: Employee;
  shifts: Shift[];
  absences: Absence[];
  employees: Employee[];
  setAbsences: Dispatch<SetStateAction<Absence[]>>;
  setShifts: Dispatch<SetStateAction<Shift[]>>;
};

export default function Absences({
  user,
  shifts,
  absences,
  employees,
  setAbsences,
  setShifts,
}: AbsencesProps) {
  const relevantAbsences =
    user.role === 'employee' ? absences.filter((absence) => absence.employeeId === user.id) : absences;

  function reportAbsence(date: string) {
    const affectedShifts = shifts.filter(
      (shift) => shift.employeeId === user.id && shift.date === date && shift.status === 'assigned',
    );

    if (affectedShifts.length === 0) {
      alert('Valitulle päivälle ei löytynyt avattavia vuoroja.');
      return;
    }

    const newAbsence: Absence = {
      id: crypto.randomUUID(),
      employeeId: user.id,
      date: date,
      status: 'pending',
    };

    setAbsences((current) => [...current, newAbsence]);

    setShifts((current) =>
      current.map((shift) =>
        shift.employeeId === user.id && shift.date === date ? { ...shift, status: 'open' } : shift,
      ),
    );

    alert(`${affectedShifts.length} työvuoroa avattu sijaisen haettavaksi.`);
  }

  function cancelAbsence(absenceId: string) {
    const absenceToCancel = absences.find((absence) => absence.id === absenceId);

    if (!absenceToCancel) {
      alert('Poissaoloa ei löytynyt.');
      return;
    }

    const affectedShifts = shifts.filter(
      (shift) =>
        shift.employeeId === absenceToCancel.employeeId &&
        shift.date === absenceToCancel.date &&
        shift.status === 'open',
    );

    setAbsences((current) => current.filter((absence) => absence.id !== absenceId));

    setShifts((current) =>
      current.map((shift) =>
        shift.employeeId === absenceToCancel.employeeId &&
        shift.date === absenceToCancel.date &&
        shift.status === 'open'
          ? { ...shift, status: 'assigned' }
          : shift,
      ),
    );

    alert(`${affectedShifts.length} työvuoron sijaishaku peruttu.`);
  }

  return (
    <>
      {user.role === 'employee' && <AbsenceForm onSubmit={reportAbsence} />}
      <section className="content-card">
        <div className="section-heading">
          <div>
            <h3>Ilmoitetut poissaolot</h3>

            {relevantAbsences.length === 0 ? (
              <p>Ei poissaoloilmoituksia.</p>
            ) : (
              <AbsenceList
                user={user}
                absences={
                  user.role === 'employee'
                    ? absences.filter((absence) => absence.employeeId === user.id)
                    : absences
                }
                employees={employees}
                cancelAbsence={cancelAbsence}
              />
            )}
          </div>
        </div>
      </section>
    </>
  );
}
