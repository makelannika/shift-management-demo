export type Employee = {
  id: string;
  name: string;
  skills: string[];
  role: 'employee' | 'supervisor';
  customers: string[];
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
    id: 'e1',
    name: 'Ella Lehto',
    skills: [''],
    role: 'supervisor',
    customers: [''],
  },
  {
    id: 'e2',
    name: 'Aino Viitanen',
    skills: ['Kotisiivous', 'Muuttosiivous'],
    role: 'employee',
    customers: ['Asiakas A', 'Asiakas B', 'Asiakas D'],
  },
  {
    id: 'e3',
    name: 'Miika Laine',
    skills: ['Kotisiivous', 'Ikkunanpesu', 'Muuttosiivous'],
    role: 'employee',
    customers: ['Asiakas C'],
  },
  {
    id: 'e4',
    name: 'Sara Niemi',
    skills: ['Kotisiivous', 'Toimistosiivous', 'Muuttosiivous'],
    role: 'employee',
    customers: ['Asiakas C', 'Asiakas D'],
  },
];

export const initialShifts: Shift[] = [
  {
    id: 's1',
    employeeId: 'e2',
    customer: 'Asiakas A',
    address: 'Kallio, Helsinki',
    date: '2026-12-14',
    startTime: '08:00',
    endTime: '11:00',
    service: 'Kotisiivous',
    status: 'assigned',
  },
  {
    id: 's2',
    employeeId: 'e2',
    customer: 'Asiakas B',
    address: 'Töölö, Helsinki',
    date: '2026-12-14',
    startTime: '12:00',
    endTime: '15:00',
    service: 'Muuttosiivous',
    status: 'assigned',
  },
  {
    id: 's3',
    employeeId: 'e3',
    customer: 'Asiakas C',
    address: 'Leppävaara, Espoo',
    date: '2026-12-14',
    startTime: '09:00',
    endTime: '12:00',
    service: 'Kotisiivous',
    status: 'open',
  },
  {
    id: 's4',
    employeeId: 'e4',
    customer: 'Asiakas D',
    address: 'Tapiola, Espoo',
    date: '2026-12-15',
    startTime: '14:00',
    endTime: '16:00',
    service: 'Kotisiivous',
    status: 'assigned',
  },
  {
    id: 's5',
    employeeId: 'e4',
    customer: 'Asiakas E',
    address: 'Pasila, Helsinki',
    date: '2026-12-15',
    startTime: '10:00',
    endTime: '12:00',
    service: 'Kotisiivous',
    status: 'assigned',
  },
  {
    id: 's6',
    employeeId: 'e3',
    customer: 'Asiakas C',
    address: 'Leppävaara, Espoo',
    date: '2026-12-21',
    startTime: '09:00',
    endTime: '12:00',
    service: 'Kotisiivous',
    status: 'open',
  },
  {
    id: 's7',
    employeeId: 'e3',
    customer: 'Asiakas C',
    address: 'Leppävaara, Espoo',
    date: '2026-12-21',
    startTime: '14:00',
    endTime: '16:00',
    service: 'Ikkunanpesu',
    status: 'open',
  },
  {
    id: 's8',
    employeeId: 'e3',
    customer: 'Asiakas C',
    address: 'Leppävaara, Espoo',
    date: '2026-12-28',
    startTime: '08:00',
    endTime: '10:00',
    service: 'Kotisiivous',
    status: 'assigned',
  },
];

export const initialAbsences: Absence[] = [
  {
    id: 'ab1',
    employeeId: 'e3',
    date: '2026-12-14',
    status: 'pending',
  },
  {
    id: 'ab2',
    employeeId: 'e3',
    date: '2026-12-21',
    status: 'pending',
  },
];

export const initialApplications: Application[] = [
  {
    id: 'app1',
    employeeId: 'e4',
    shiftId: 's6',
    status: 'pending',
  },
  {
    id: 'app2',
    employeeId: 'e2',
    shiftId: 's6',
    status: 'pending',
  },
];
