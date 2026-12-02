import { type Shift, type Application, type Employee, type Absence } from '../data/mockData';

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

export function overlaps(shift1: Shift, shift2: Shift) {
  if (shift1.date !== shift2.date) return false;

  return (
    toMinutes(shift1.startTime) < toMinutes(shift2.endTime) &&
    toMinutes(shift1.endTime) > toMinutes(shift2.startTime)
  );
}

function hasOverlappingShift(shifts: Shift[], targetShift: Shift, employeeId: string) {
  return shifts.some((shift) => {
    if (
      shift.id === targetShift.id ||
      shift.employeeId !== employeeId ||
      shift.date !== targetShift.date ||
      shift.status !== 'assigned'
    ) {
      return false;
    }

    return overlaps(targetShift, shift);
  });
}

export function isEligible(
  employees: Employee[],
  shifts: Shift[],
  absences: Absence[],
  employeeId: string,
  shiftId: string,
): boolean {
  const employee = employees.find((employee) => employee.id === employeeId);
  const targetShift = shifts.find((shift) => shift.id === shiftId);

  if (!employee || !targetShift || targetShift.status !== 'open') return false;
  if (targetShift.employeeId === employeeId) return false;
  if (!employee.skills.includes(targetShift.service)) return false;

  const hasAbsence = absences.some(
    (absence) => absence.employeeId === employeeId && absence.date === targetShift.date,
  );

  if (hasAbsence) return false;

  if (hasOverlappingShift(shifts, targetShift, employeeId)) return false;

  return true;
}

export function alreadyApplied(
  applications: Application[],
  shiftId: string,
  employeeId: string,
): boolean {
  return applications.some(
    (application) =>
      application.shiftId === shiftId &&
      application.employeeId === employeeId &&
      application.status !== 'closed',
  );
}
