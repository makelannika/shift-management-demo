import { type Employee } from '../data/mockData';

type WelcomeSectionProps = {
  user: Employee;
};

export default function WelcomeSection({ user }: WelcomeSectionProps) {
  return (
    <>
      <section className="welcome-section">
        <div>
          <h2>Hei, {user.name.split(' ')[0]}!</h2>
          {user.role === 'supervisor' && <p>Tässä on yhteenveto työvuorojen tilanteesta.</p>}
        </div>
        <span className="date">
          {new Date().toLocaleDateString('fi-FI', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </span>
      </section>
    </>
  );
}
