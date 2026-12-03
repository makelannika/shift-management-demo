import { type Employee, type Shift, type Application, type Absence } from '../data/mockData';

import { House, Check } from 'lucide-react';

type ApplicationHandlingProps = {
  shifts: Shift[];
  applications: Application[];
  employees: Employee[];
  absences: Absence[];
  isEligible: (
    employees: Employee[],
    shifts: Shift[],
    absences: Absence[],
    employeeId: string,
    shiftId: string,
  ) => boolean;
  approveApplication: (applicationId: string) => void;
};

export default function ApplicationHandling({
  shifts,
  applications,
  employees,
  absences,
  isEligible,
  approveApplication,
}: ApplicationHandlingProps) {
  return (
    <section className="content-card">
      <div className="section-heading">
        <div>
          <h3>Hakemusten käsittely</h3>
          <p>Tarkastele avoimia vuoroja ja hyväksy sijaisuuksia.</p>
        </div>
      </div>

      {shifts
        .filter((shift) => shift.status === 'open')
        .map((shift) => {
          const pendingApplications = applications.filter(
            (application) => application.shiftId === shift.id && application.status === 'pending',
          );

          const eligibleEmployees = employees.filter((employee) =>
            isEligible(employees, shifts, absences, employee.id, shift.id),
          );

          return (
            <div className="supervisor-shift" key={shift.id}>
              <div className="replacement-info">
                <strong>
                  {shift.service} · {shift.address}
                </strong>
                <span>
                  {shift.date} · {shift.startTime}–{shift.endTime}
                </span>
              </div>

              {pendingApplications.length === 0 ? (
                <div className="empty-notice">
                  Ei vielä hakemuksia.
                  {eligibleEmployees.length === 0
                    ? ' Sopivia ja saatavilla olevia työntekijöitä ei löytynyt.'
                    : ` ${eligibleEmployees.length} ${
                        eligibleEmployees.length === 1
                          ? 'soveltuva työntekijä'
                          : 'soveltuvaa työntekijää'
                      } voi hakea vuoroa.`}
                </div>
              ) : (
                pendingApplications.map((application) => {
                  const applicant = employees.find(
                    (employee) => employee.id === application.employeeId,
                  );

                  return (
                    <div className="application-row" key={application.id}>
                      <div>
                        <strong>{applicant?.name}</strong>
                        <span>{applicant?.skills.join(' · ')}</span>

                        {applicant?.customers.includes(shift.customer) && (
                          <span className="customer-familiarity">
                            <House size={16} />
                            <Check size={14} />
                            Tuttu asiakas
                          </span>
                        )}
                      </div>

                      <button
                        className="secondary-button"
                        onClick={() => approveApplication(application.id)}
                      >
                        Hyväksy sijaiseksi
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          );
        })}

      {shifts.every((shift) => shift.status !== 'open') && (
        <p className="muted-text">Ei avoimia sijaisvuoroja.</p>
      )}
    </section>
  );
}
