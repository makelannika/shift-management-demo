import { type Employee, type Shift, type Application, type Absence } from '../data/mockData';

import { isEligible, alreadyApplied } from '../utils/applicationHelpers';

import { House, Check } from 'lucide-react';

type OpenShiftsListProps = {
  shifts: Shift[];
  employees: Employee[];
  absences: Absence[];
  applications: Application[];
  user: Employee;
  applyForShift: (shiftId: string) => void;
};

export default function OpenShiftsList({
  shifts,
  employees,
  absences,
  applications,
  user,
  applyForShift,
}: OpenShiftsListProps) {
  return (
    <>
      <section className="content-card">
        <h3>Avoimet sijaisvuorot</h3>

        {shifts.filter((shift) => shift.status === 'open').length === 0 ? (
          <p className="muted-text">Ei avoimia vuoroja.</p>
        ) : (
          shifts
            .filter((shift) => shift.status === 'open')
            .map((shift) => {
              const eligible = isEligible(employees, shifts, absences, user.id, shift.id);

              const applied = alreadyApplied(applications, shift.id, user.id);

              const applicantCount = applications.filter(
                (application) =>
                  application.shiftId === shift.id && application.status === 'pending',
              ).length;

              return (
                <div className="replacement-row" key={shift.id}>
                  <div className="replacement-info">
                    <strong>{shift.service}</strong>

                    <span>
                      {shift.date} · {shift.startTime}–{shift.endTime}
                    </span>

                    <span>{shift.address}</span>

                    {user.customers.includes(shift.customer) && (
                      <span className="customer-familiarity">
                        <House size={16} />
                        <Check size={14} />
                        Tuttu asiakas
                      </span>
                    )}

                    <span>{applicantCount} odottavaa hakemusta</span>
                  </div>

                  <div className="replacement-action">
                    {!eligible && !applied && (
                      <span className="status status-closed">Ei sovellu</span>
                    )}

                    {applied ? (
                      <span className="status status-pending">Haettu</span>
                    ) : (
                      <button
                        className="secondary-button"
                        disabled={!eligible}
                        onClick={() => applyForShift(shift.id)}
                      >
                        Hae vuoroa
                      </button>
                    )}
                  </div>
                </div>
              );
            })
        )}
      </section>
    </>
  );
}
