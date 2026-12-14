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

const initialShifts: Shift[] = [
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

const initialAbsences: Absence[] = [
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

const initialApplications: Application[] = [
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

const BASELINE_DATE = '2026-12-14';
const FIRST_SHIFT_OFFSET = 2;

function getDaysBetween(date: string, baseline: string): number {
  const [year, month, day] = date.split('-').map(Number);
  const [baseYear, baseMonth, baseDay] = baseline.split('-').map(Number);

  const currentUtc = Date.UTC(year, month - 1, day);
  const baselineUtc = Date.UTC(baseYear, baseMonth - 1, baseDay);

  return Math.round((currentUtc - baselineUtc) / (1000 * 60 * 60 * 24));
}

function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function moveDateToCurrentPeriod(originalDate: string): string {
  const offset = getDaysBetween(originalDate, BASELINE_DATE);

  const today = new Date();
  const newDate = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate() + FIRST_SHIFT_OFFSET + offset,
  );

  return formatLocalDate(newDate);
}

export function createDemoData() {
  return {
    shifts: initialShifts.map((shift) => ({
      ...shift,
      date: moveDateToCurrentPeriod(shift.date),
    })),

    absences: initialAbsences.map((absence) => ({
      ...absence,
      date: moveDateToCurrentPeriod(absence.date),
    })),

    applications: initialApplications.map((application) => ({
      ...application,
    })),
  };
}
