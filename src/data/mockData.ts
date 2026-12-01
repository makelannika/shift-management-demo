export type Employee = {
  id: string;
  name: string;
  skills: string[];
  role: 'employee' | 'supervisor';
};

export type Shift = {
  id: string;
  employeeId: string;
  customer: string;
  address: string;
  date: string;
  startTime: string;
  endTime: string;
  service: string;
  status: 'assigned' | 'open';
};

export type Absence = {
  id: string;
  employeeId: string;
  date: string;
  status: 'approved' | 'pending' | 'rejected';
};

export type Application = {
  id: string;
  employeeId: string;
  shiftId: string;
  status: 'approved' | 'pending' | 'closed';
};

export const employees: Employee[] = [
  {
    id: 'e0',
    name: 'Ella Lehto',
    skills: [''],
    role: 'supervisor',
  },
  {
    id: 'e1',
    name: 'Aino Viitanen',
    skills: ['Kotisiivous', 'Muuttosiivous'],
    role: 'employee',
  },
  {
    id: 'e2',
    name: 'Miika Laine',
    skills: ['Kotisiivous', 'Ikkunanpesu', 'Muuttosiivous'],
    role: 'employee',
  },
  {
    id: 'e3',
    name: 'Sara Niemi',
    skills: ['Kotisiivous', 'Toimistosiivous', 'Muuttosiivous'],
    role: 'employee',
  },
];

export const initialShifts: Shift[] = [
  {
    id: 's1',
    employeeId: 'e1',
    customer: 'Asiakas A',
    address: 'Kallio, Helsinki',
    date: '2026-12-04',
    startTime: '08:00',
    endTime: '11:00',
    service: 'Kotisiivous',
    status: 'assigned',
  },
  {
    id: 's2',
    employeeId: 'e1',
    customer: 'Asiakas B',
    address: 'Töölö, Helsinki',
    date: '2026-12-04',
    startTime: '12:00',
    endTime: '15:00',
    service: 'Muuttosiivous',
    status: 'assigned',
  },
  {
    id: 's3',
    employeeId: 'e2',
    customer: 'Asiakas C',
    address: 'Leppävaara, Espoo',
    date: '2026-12-04',
    startTime: '09:00',
    endTime: '12:00',
    service: 'Kotisiivous',
    status: 'assigned',
  },
  {
    id: 's4',
    employeeId: 'e2',
    customer: 'Asiakas D',
    address: 'Leppävaara, Espoo',
    date: '2026-11-29',
    startTime: '09:00',
    endTime: '12:00',
    service: 'Kotisiivous',
    status: 'assigned',
  },
  {
    id: 's5',
    employeeId: 'e3',
    customer: 'Asiakas E',
    address: 'Pasila, Helsinki',
    date: '2026-12-04',
    startTime: '10:00',
    endTime: '12:00',
    service: 'Kotisiivous',
    status: 'assigned',
  },
];

export const initialAbsences: Absence[] = [];

export const initialApplications: Application[] = [];
