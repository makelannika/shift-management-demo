import {
  LayoutDashboard,
  CalendarDays,
  ClipboardList,
  ClipboardCheck,
  RotateCcw,
} from 'lucide-react';

type SidebarProps = {
  activePage: string;
  onNavigate: (page: string) => void;
  onReset: () => void;
};

const navigation = [
  { id: 'dashboard', label: 'Yleiskatsaus', icon: LayoutDashboard },
  { id: 'shifts', label: 'Työvuorot', icon: CalendarDays },
  { id: 'absences', label: 'Poissaolot', icon: ClipboardList },
  { id: 'replacements', label: 'Sijaisuudet', icon: ClipboardCheck },
];

export default function Sidebar({ activePage, onNavigate, onReset }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">K</div>
        <div>
          <strong>Kotova</strong>
        </div>
      </div>

      <div className="nav-label">VALIKKO</div>

      <nav>
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              className={`nav-item ${activePage === item.id ? 'active' : ''}`}
              onClick={() => onNavigate(item.id)}
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <button className="nav-item" onClick={() => onReset()}>
          <RotateCcw size={19} />
          <span>Resetoi</span>
        </button>
      </div>
    </aside>
  );
}
