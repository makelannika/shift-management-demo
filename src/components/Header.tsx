import type { Employee } from '../data/mockData';

type HeaderProps = {
  title: string;
  user: Employee;
  employees: Employee[];
  setActiveUser: (user: Employee) => void;
};

export default function Header({ title, user, employees, setActiveUser }: HeaderProps) {
  return (
    <header className="header">
      <div>
        <div className="breadcrumb">Kotova / Työvuorot</div>
        <h1>{title}</h1>
      </div>

      <div className="header-actions">
        <div className="profile">
          <div className="avatar">
            {user.name
              .split(' ')
              .map((name) => name[0])
              .join('')}
          </div>
          <div className="profile-info">
            <select
              value={user.id}
              onChange={(event) => {
                const selectedUser = employees.find(
                  (employee) => employee.id === event.target.value,
                );

                if (selectedUser) {
                  setActiveUser(selectedUser);
                }
              }}
            >
              <optgroup label="Esihenkilö">
                {employees
                  .filter((employee) => employee.role === 'supervisor')
                  .map((employee) => (
                    <option key={employee.id} value={employee.id}>
                      {employee.name}
                    </option>
                  ))}
              </optgroup>

              <optgroup label="Työntekijät">
                {employees
                  .filter((employee) => employee.role === 'employee')
                  .map((employee) => (
                    <option key={employee.id} value={employee.id}>
                      {employee.name}
                    </option>
                  ))}
              </optgroup>
            </select>
            <span>{user.role === 'supervisor' ? 'Esihenkilö' : 'Työntekijä'}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
