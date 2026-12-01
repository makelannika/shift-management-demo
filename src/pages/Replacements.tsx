import { type Dispatch, type SetStateAction } from 'react';
import { type Employee, type Shift, type Absence, type Application } from '../data/mockData';

type replacementsProps = {
  user: Employee;
  employees: Employee[];
  shifts: Shift[];
  absences: Absence[];
  applications: Application[];
  setApplications: Dispatch<SetStateAction<Application[]>>;
  setShifts: Dispatch<SetStateAction<Shift[]>>;
};

const statusLabels: Record<Application['status'], string> = {
  pending: 'Odottaa hyväksyntää',
  approved: 'Hyväksytty',
  closed: 'Ei valittu',
};

export default function Replacements({
  user,
  employees,
  shifts,
  absences,
  applications,
  setApplications,
  setShifts,
}: replacementsProps) {
  function toMinutes(time: string): number {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  }

  function overlaps(shift1: Shift, shift2: Shift) {
    return (
      toMinutes(shift1.startTime) < toMinutes(shift2.endTime) &&
      toMinutes(shift1.endTime) > toMinutes(shift2.startTime)
    );
  }

  function hasOverlappingShift(employeeId: string, targetShift: Shift) {
    return shifts.some((shift) => {
      if (
        shift.id === targetShift.id ||
        shift.employeeId !== employeeId ||
        shift.date !== targetShift.date ||
        shift.status !== 'assigned'
      ) {
        return false;
      }

      return overlaps(targetShift, shift);
    });
  }

  function isEligible(employeeId: string, shiftId: string): boolean {
    const employee = employees.find((employee) => employee.id === employeeId);
    const targetShift = shifts.find((shift) => shift.id === shiftId);

    if (!employee || !targetShift || targetShift.status !== 'open') return false;
    if (targetShift.employeeId === employeeId) return false;
    if (!employee.skills.includes(targetShift.service)) return false;

    const hasAbsence = absences.some(
      (absence) => absence.employeeId === employeeId && absence.date === targetShift.date,
    );

    if (hasAbsence) return false;

    if (hasOverlappingShift(employeeId, targetShift)) return false;

    return true;
  }

  function alreadyApplied(shiftId: string): boolean {
    return applications.some(
      (application) =>
        application.shiftId === shiftId &&
        application.employeeId === user.id &&
        application.status !== 'closed',
    );
  }
  function applyForShift(shiftId: string) {
    if (!isEligible(user.id, shiftId)) {
      alert('Et voi hakea tätä vuoroa.');
      return;
    }

    if (alreadyApplied(shiftId)) {
      alert('Olet jo hakenut tätä vuoroa.');
      return;
    }

    const newApplication: Application = {
      id: crypto.randomUUID(),
      employeeId: user.id,
      shiftId,
      status: 'pending',
    };

    setApplications((current) => [...current, newApplication]);
  }

  function withdrawApplication(applicationId: string) {
    setApplications((current) =>
      current.map((application) => (application.id === applicationId ? { ...application, status: 'closed' } : application)),
    );
  }

  function removeApplication(applicationId: string) {
    setApplications((current) => current.filter((application) => application.id !== applicationId));
  }

  function approveApplication(applicationId: string) {
    const application = applications.find((item) => item.id === applicationId);

    if (!application || application.status !== 'pending') return;

    const shift = shifts.find((item) => item.id === application.shiftId);

    if (!shift || shift.status !== 'open') {
      alert('Vuoro ei ole enää avoinna.');
      return;
    }

    if (!isEligible(application.employeeId, application.shiftId)) {
      alert('Hakija ei ole enää saatavilla tai sovellu tähän vuoroon.');
      return;
    }

    setShifts((current) =>
      current.map((item) =>
        item.id === shift.id
          ? {
              ...item,
              employeeId: application.employeeId,
              status: 'assigned',
            }
          : item,
      ),
    );

    setApplications((current) =>
      current.map((item) => {
        if (item.id === applicationId) {
          return { ...item, status: 'approved' };
        }

        if (item.shiftId === application.shiftId && item.status === 'pending') {
          return { ...item, status: 'closed' };
        }

        const shiftToCompare = shifts.find((s) => s.id === item.shiftId);

        if (
          shiftToCompare &&
          item.shiftId !== application.shiftId &&
          item.employeeId === application.employeeId &&
          item.status === 'pending' &&
          overlaps(shift, shiftToCompare)
        ) {
          return { ...item, status: 'closed' };
        }

        return item;
      }),
    );
  }

  return (
    <>
      <section className="content-card">
        <div className="section-heading">
          <div>
            <h3>Sijaisvuorojen hallinta</h3>
            <p>
              {user.role === 'employee'
                ? 'Hae avoimia vuoroja.'
                : 'Käsittele työntekijöiden hakemuksia.'}
            </p>
          </div>
        </div>
      </section>

      {user.role === 'employee' && (
        <>
          <section className="content-card">
            <h3>Omat hakemukset</h3>

            {applications.filter((application) => application.employeeId === user.id).length ===
            0 ? (
              <p className="muted-text">Et ole vielä hakenut vuoroja.</p>
            ) : (
              applications
                .filter((application) => application.employeeId === user.id)
                .map((application) => {
                  const shift = shifts.find((item) => item.id === application.shiftId);

                  return (
                    <div className="replacement-row" key={application.id}>
                      <div className="replacement-info">
                        <strong>{shift?.service}</strong>
                        <span>
                          {shift?.date} · {shift?.startTime}–{shift?.endTime}
                        </span>
                        <span>{shift?.address}</span>
                      </div>

                      <div className="replacement-action">
                        <span className={`status status-${application.status}`}>
                          {statusLabels[application.status]}
                        </span>

                        {application.status === 'pending' && (
                          <button
                            className="secondary-button"
                            onClick={() => withdrawApplication(application.id)}
                          >
                            Peru hakemus
                          </button>
                        )}
                        {application.status === 'closed' && (
                          <button
                            className="secondary-button"
                            onClick={() => removeApplication(application.id)}
                          >
                            Poista
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
            )}
          </section>

          <section className="content-card">
            <h3>Avoimet sijaisvuorot</h3>

            {shifts.filter((shift) => shift.status === 'open').length === 0 ? (
              <p className="muted-text">Ei avoimia vuoroja.</p>
            ) : (
              shifts
                .filter((shift) => shift.status === 'open')
                .map((shift) => {
                  const eligible = isEligible(user.id, shift.id);

                  const applied = alreadyApplied(shift.id);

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
      )}

      {user.role === 'supervisor' && (
        <section className="content-card">
          <div className="section-heading">
            <div>
              <h3>Hakemusten käsittely</h3>
              <p>Esihenkilö hyväksyy lopullisen sijaisen.</p>
            </div>
          </div>

          {shifts
            .filter((shift) => shift.status === 'open')
            .map((shift) => {
              const pendingApplications = applications.filter(
                (application) =>
                  application.shiftId === shift.id && application.status === 'pending',
              );

              const eligibleEmployees = employees.filter((employee) =>
                isEligible(employee.id, shift.id),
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
                        : ` ${eligibleEmployees.length} soveltuvaa työntekijää voi hakea vuoroa.`}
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
      )}
    </>
  );
}
