import { type Shift, type Absence, type Application } from '../data/mockData';

import { CalendarDays, Users, AlertCircle } from 'lucide-react';

type StatsProps = {
  upcomingShifts: Shift[];
  absences: Absence[];
  shifts: Shift[];
  applications: Application[];
};

export default function Stats({ upcomingShifts, absences, shifts, applications }: StatsProps) {
  const openShifts = shifts.filter((shift) => shift.status === 'open');
  const openApplications = applications.filter((application) => application.status === 'pending');

  const stats = [
    {
      label: 'Työvuoroja',
      value: upcomingShifts.length,
      icon: CalendarDays,
    },
    {
      label: 'Poissaoloja',
      value: absences.length,
      icon: AlertCircle,
      detail: 'Odottaa hyväksyntää',
    },
    {
      label: 'Avoimia vuoroja',
      value: openShifts.length,
      icon: AlertCircle,
      detail: 'Odottaa sijaista',
    },
    {
      label: 'Avoimia sijaisuushakuja',
      value: openApplications.length,
      icon: Users,
      detail: 'Odottaa vastausta',
    },
  ];

  return (
    <>
      <section className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <article className="stat-card" key={stat.label}>
              <div className="stat-top">
                <span>{stat.label}</span>
                <div className="stat-icon">
                  <Icon size={20} />
                </div>
              </div>
              <strong className="stat-value">{stat.value}</strong>
              {stat.detail && <span className="stat-detail">{stat.detail}</span>}
            </article>
          );
        })}
      </section>
    </>
  );
}
