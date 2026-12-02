import { type Absence, type Employee } from '../data/mockData';

type absenceListProps = {
  user: Employee;
  employees: Employee[];
  absences: Absence[];
  cancelAbsence: (absenceId: string) => void;
};

export default function AbsenceList({
  user,
  employees,
  absences,
  cancelAbsence,
}: absenceListProps) {
  return (
    <section className="content-card">
      <div className="section-heading">
        <div>
          <h3>Ilmoitetut poissaolot</h3>

          {absences.length === 0 ? (
            <p>Ei poissaoloilmoituksia</p>
          ) : (
            absences.map((absence) => (
              <div className="shift-row" key={absence.id}>
                <strong>
                  {employees.find((employee) => employee.id === absence.employeeId)?.name}{' '}
                </strong>
                <span>{absence.date}</span>
                <span className="status status-pending">Ilmoitettu</span>
                {user.role === 'employee' && (
                  <button className="secondary-button" onClick={() => cancelAbsence(absence.id)}>
                    Peruuta
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
