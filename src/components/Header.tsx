import { Bell, ChevronDown } from 'lucide-react';
import type { Employee } from '../data/mockData';

type HeaderProps = {
  title: string;
  user: Employee;
  setActiveUser?: (user: Employee) => void;
};

export default function Header({ title, user }: HeaderProps) {
  return (
    <header className="header">
      <div>
        <div className="breadcrumb">Kotova / Työvuorot</div>
        <h1>{title}</h1>
      </div>

      <div className="header-actions">
        <button className="icon-button" aria-label="Ilmoitukset">
          <Bell size={20} />
          <span className="notification-dot" />
        </button>

        <div className="profile">
          <div className="avatar">
            {user.name
              .split(' ')
              .map((name) => name[0])
              .join('')}
          </div>
          <div className="profile-info">
            <strong>{user.name}</strong>
            <span>{user.role === 'supervisor' ? 'Esihenkilö' : 'Työntekijä'}</span>
          </div>
          <ChevronDown size={16} />
        </div>
      </div>
    </header>
  );
}
