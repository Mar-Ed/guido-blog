import source from '../data/baseline-schedule.json';
import simulation from '../data/project-simulation.json';
import { estimateProjectCosts } from './project-costs';

export const baselineStart = source.start;
export const baselineFinish = source.finish;
export const plannedWeeks = source.weeks;
export const calendarHolidays = ['2027-01-01', '2027-03-25', '2027-03-26', '2027-05-01', '2027-06-07', '2027-06-29', '2027-07-23', '2027-07-28', '2027-07-29', '2027-08-06', '2027-08-30', '2027-10-08', '2027-11-01', '2027-12-08', '2027-12-09', '2027-12-25'];
const dayMs = 86_400_000;
const isoDate = (date: Date) => date.toISOString().slice(0, 10);
const readDate = (date: string) => new Date(`${date}T12:00:00Z`);

export function isWorkingDay(date: string) {
  const weekday = readDate(date).getUTCDay();
  return weekday !== 0 && weekday !== 6 && !calendarHolidays.includes(date);
}

export function addWorkingDays(date: string, count: number): string {
  if (!Number.isInteger(count) || Math.abs(count) > 5000) throw new RangeError('Desplazamiento fuera del horizonte de cálculo.');
  const result = readDate(date);
  let remaining = Math.abs(count);
  while (remaining) {
    result.setUTCDate(result.getUTCDate() + Math.sign(count));
    if (isWorkingDay(isoDate(result))) remaining--;
  }
  return isoDate(result);
}

export function workingDates(start: string, finish: string): string[] {
  if (finish < start) throw new RangeError('El fin debe ser posterior al inicio.');
  const dates = [];
  for (let t = readDate(start).getTime(); t <= readDate(finish).getTime(); t += dayMs) {
    const date = isoDate(new Date(t));
    if (isWorkingDay(date)) dates.push(date);
  }
  return dates;
}

export const projectDays = workingDates(baselineStart, baselineFinish);
export const reportWeeks = Array.from({ length: plannedWeeks }, (_, i) => {
  const date = readDate(baselineStart);
  date.setUTCDate(date.getUTCDate() + i * 7);
  const start = isoDate(date);
  date.setUTCDate(date.getUTCDate() + 4);
  const finish = isoDate(date) < baselineFinish ? isoDate(date) : baselineFinish;
  return { label: `S${i + 1}`, start, finish, workingDays: workingDates(start, finish).length };
});

export function formatDate(date: string): string {
  const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const [year, month, day] = date.split('-');
  return `${day} ${months[Number(month) - 1]} ${year}`;
}

export type BaselineActivity = { code: string; label: string; phase: string; duration: number; notBefore?: number; sourceStart: string; sourceFinish: string; source: string; predecessors: { code: string; type: string; lag: number }[] };

function edgeOffset(predecessor: BaselineActivity, successor: BaselineActivity, relation: { type: string; lag: number }) {
  const offsets: Record<string, number> = { FS: predecessor.duration, SS: 0, FF: predecessor.duration - successor.duration, SF: -successor.duration };
  if (!(relation.type in offsets)) throw new Error('Tipo de precedencia desconocido.');
  return offsets[relation.type] + relation.lag;
}

export function calculateCpm(activities: BaselineActivity[] = source.activities) {
  const byCode = new Map(activities.map(activity => [activity.code, activity]));
  if (byCode.size !== activities.length) throw new Error('Código de actividad duplicado.');
  for (const activity of activities) {
    if (!Number.isFinite(activity.duration) || activity.duration < 0 || !Number.isFinite(activity.notBefore ?? 0) || (activity.notBefore ?? 0) < 0) throw new RangeError('Duración inválida.');
    for (const predecessor of activity.predecessors) {
      if (!byCode.has(predecessor.code) || !Number.isFinite(predecessor.lag)) throw new Error('Predecesora o desfase inválido.');
    }
  }
  const order: string[] = [];
  const early = new Map<string, number>();
  const pending = new Map(byCode);
  while (pending.size) {
    const ready = [...pending.values()].filter(activity => activity.predecessors.every(link => early.has(link.code)));
    if (!ready.length) throw new Error('La red contiene un ciclo de precedencias.');
    for (const activity of ready) {
      const start = Math.max(activity.notBefore ?? 0, ...activity.predecessors.map(link => early.get(link.code)! + edgeOffset(byCode.get(link.code)!, activity, link)));
      early.set(activity.code, start);
      order.push(activity.code);
      pending.delete(activity.code);
    }
  }
  const duration = Math.max(0, ...activities.map(activity => early.get(activity.code)! + activity.duration));
  const late = new Map(activities.map(activity => [activity.code, duration - activity.duration]));
  const successors = new Map(activities.map(activity => [activity.code, [] as { activity: BaselineActivity; offset: number }[]]));
  for (const activity of activities) for (const link of activity.predecessors) successors.get(link.code)!.push({ activity, offset: edgeOffset(byCode.get(link.code)!, activity, link) });
  for (const code of [...order].reverse()) {
    late.set(code, Math.min(late.get(code)!, ...successors.get(code)!.map(link => late.get(link.activity.code)! - link.offset)));
  }
  const rows = activities.map(activity => {
    const es = early.get(activity.code)!;
    const ls = late.get(activity.code)!;
    const float = Math.abs(ls - es) < 1e-8 ? 0 : ls - es;
    return { ...activity, es, ef: es + activity.duration, ls, lf: ls + activity.duration, float, critical: float === 0 };
  });
  return { rows, duration, finish: addWorkingDays(baselineStart, Math.max(0, Math.ceil(duration) - 1)), criticalCount: rows.filter(row => row.critical).length };
}

export type CostEstimate = ReturnType<typeof estimateProjectCosts>;

export function splitReserve(estimate: CostEstimate, managementShare = simulation.managementReserveShare) {
  if (!Number.isFinite(managementShare) || managementShare < 0 || managementShare > 100) throw new RangeError('La distribución de la reserva debe estar entre 0 y 100 %.');
  const managementCents = Math.round(estimate.contingencyCents * managementShare / 100);
  const contingencyCents = estimate.contingencyCents - managementCents;
  return { directCents: estimate.directCents, contingencyCents, managementCents, baselineCents: estimate.directCents + contingencyCents, totalCents: estimate.initialCents };
}

export function distributeCents(total: number, weights: number[]) {
  if (!Number.isSafeInteger(total) || total < 0 || weights.some(weight => !Number.isFinite(weight) || weight < 0)) throw new RangeError('Importes o ponderaciones inválidos.');
  const weightTotal = weights.reduce((sum, weight) => sum + weight, 0);
  if (weightTotal <= 0) throw new RangeError('La distribución requiere días o importes positivos.');
  const amounts = weights.map(weight => Math.floor(total * weight / weightTotal));
  const remainder = total - amounts.reduce((sum, value) => sum + value, 0);
  const ranking = weights.map((weight, index) => ({ index, fraction: total * weight / weightTotal - amounts[index] })).sort((a, b) => b.fraction - a.fraction || a.index - b.index);
  for (let i = 0; i < remainder; i++) amounts[ranking[i].index]++;
  return amounts;
}

export function buildWeeklyPlan(estimate: CostEstimate = estimateProjectCosts(), managementShare = simulation.managementReserveShare) {
  const reserves = splitReserve(estimate, managementShare);
  const phases = estimate.phases.map(phase => {
    const windows = source.phaseWindows.filter(window => window.phase === phase.phase);
    const dates = new Set(windows.flatMap(window => workingDates(window.start, window.finish)));
    const weights = reportWeeks.map(week => [...dates].filter(date => date >= week.start && date <= week.finish).length);
    return { ...phase, weeklyCents: distributeCents(phase.totalCents, weights) };
  });
  const direct = reportWeeks.map((_, i) => phases.reduce((sum, phase) => sum + phase.weeklyCents[i], 0));
  const contingency = reserves.contingencyCents ? distributeCents(reserves.contingencyCents, direct) : direct.map(() => 0);
  let directTotal = 0;
  let baselineTotal = 0;
  const weeks = reportWeeks.map((week, i) => {
    directTotal += direct[i];
    baselineTotal += direct[i] + contingency[i];
    return { ...week, directCents: direct[i], contingencyCents: contingency[i], baselinePeriodCents: direct[i] + contingency[i], directAccumulatedCents: directTotal, baselineAccumulatedCents: baselineTotal, fundingCents: 0, fundingAccumulatedCents: 0 };
  });
  // Proposed own-fund releases: opening, acquisition, installation and acceptance.
  const releaseWeeks = [0, 2, 5, 8];
  for (let i = 0; i < releaseWeeks.length; i++) {
    const from = releaseWeeks[i];
    const to = releaseWeeks[i + 1] ?? weeks.length;
    weeks[from].fundingCents = weeks.slice(from, to).reduce((sum, week) => sum + week.baselinePeriodCents, 0) + (i === releaseWeeks.length - 1 ? reserves.managementCents : 0);
  }
  let fundingTotal = 0;
  for (const week of weeks) {
    fundingTotal += week.fundingCents;
    week.fundingAccumulatedCents = fundingTotal;
  }
  return { phases, weeks, reserves, releaseWeeks };
}

export function earnedSchedule(es: number, at: number, pd = plannedWeeks) {
  if (![es, at, pd].every(Number.isFinite) || pd <= 0 || es < 0 || es > pd || at < 0) throw new RangeError('ES debe estar entre 0 y PD; AT debe ser mayor o igual a cero.');
  const sv = es - at;
  const spi = at > 0 ? es / at : null;
  const forecast = spi && spi > 0 ? at + (pd - es) / spi : null;
  const shift = forecast === null ? null : Math.round((forecast - pd) * 5);
  const candidate = shift !== null && Math.abs(shift) <= 5000 ? addWorkingDays(baselineFinish, shift) : null;
  const finish = candidate?.startsWith('2027-') ? candidate : null;
  return { sv, spi, forecast, finish, status: sv > 0 ? 'Adelantado' : sv < 0 ? 'Retrasado' : 'Según el plan' };
}

export function reconcileFunding(weeks: { fundingCents: number; fundingAccumulatedCents: number; baselineAccumulatedCents: number }[], capacityCents: number | null) {
  if (capacityCents !== null && (!Number.isFinite(capacityCents) || capacityCents < 0)) throw new RangeError('Capacidad de caja inválida.');
  return { covered: weeks.every(week => week.fundingAccumulatedCents >= week.baselineAccumulatedCents), breaches: capacityCents === null ? null : weeks.flatMap((week, index) => week.fundingCents > capacityCents ? [{ week: index + 1, gapCents: week.fundingCents - capacityCents }] : []) };
}
