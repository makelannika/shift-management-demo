import { type Application, type Shift } from '../data/mockData';

const statusLabels: Record<Application['status'], string> = {
  pending: 'Odottaa hyväksyntää',
  approved: 'Hyväksytty',
  closed: 'Ei valittu',
};

type ApplicationListProps = {
  applications: Application[];
  shifts: Shift[];
  userId: string;
  withdrawApplication: (applicationId: string) => void;
  removeApplication: (applicationId: string) => void;
};
export default function ApplicationList({
  applications,
  shifts,
  userId,
  withdrawApplication,
  removeApplication,
}: ApplicationListProps) {
  return (
    <>
      <section className="content-card">
        <h3>Omat hakemukset</h3>

        {applications.filter((application) => application.employeeId === userId).length === 0 ? (
          <p className="muted-text">Et ole vielä hakenut vuoroja.</p>
        ) : (
          applications
            .filter((application) => application.employeeId === userId)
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
    </>
  );
}
