import { type Absence, type Employee } from '../data/mockData';

type absenceListProps = {
  user: Employee;
  absences: Absence[];
  employees: Employee[];
  cancelAbsence: (absenceId: string) => void;
};

export default function AbsenceList({
  absences,
  employees,
  cancelAbsence,
  user,
}: absenceListProps) {
  return absences.map((absence) => (
    <div className="shift-row" key={absence.id}>
      <strong>{employees.find((employee) => employee.id === absence.employeeId)?.name}</strong>
      <span>{absence.date}</span>
      <span className="status status-pending">Ilmoitettu</span>
      {user.role === 'employee' && (
        <button className="secondary-button" onClick={() => cancelAbsence(absence.id)}>
          Peru ilmoitus
        </button>
      )}
    </div>
  ));
}
