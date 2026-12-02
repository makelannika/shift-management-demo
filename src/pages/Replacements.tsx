import { type Dispatch, type SetStateAction } from 'react';
import { type Employee, type Shift, type Absence, type Application } from '../data/mockData';

import { alreadyApplied, isEligible, overlaps } from '../utils/applicationHelpers';

import ApplicationList from '../components/ApplicationList';
import OpenShiftsList from '../components/OpenShiftsList';
import ApplicationHandling from '../components/ApplicationHandling';

type replacementsProps = {
  user: Employee;
  employees: Employee[];
  shifts: Shift[];
  absences: Absence[];
  applications: Application[];
  setApplications: Dispatch<SetStateAction<Application[]>>;
  setShifts: Dispatch<SetStateAction<Shift[]>>;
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
  function applyForShift(shiftId: string) {
    if (!isEligible(employees, shifts, absences, user.id, shiftId)) {
      alert('Et voi hakea tätä vuoroa.');
      return;
    }

    if (alreadyApplied(applications, shiftId, user.id)) {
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
      current.map((application) =>
        application.id === applicationId ? { ...application, status: 'closed' } : application,
      ),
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

    if (!isEligible(employees, shifts, absences, application.employeeId, application.shiftId)) {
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
          <ApplicationList
            applications={applications}
            shifts={shifts}
            userId={user.id}
            withdrawApplication={withdrawApplication}
            removeApplication={removeApplication}
          />

          <OpenShiftsList
            shifts={shifts}
            employees={employees}
            absences={absences}
            applications={applications}
            user={user}
            applyForShift={applyForShift}
          />
        </>
      )}

      {user.role === 'supervisor' && (
        <>
          <ApplicationHandling
            shifts={shifts}
            applications={applications}
            employees={employees}
            absences={absences}
            isEligible={isEligible}
            approveApplication={approveApplication}
          />
        </>
      )}
    </>
  );
}
