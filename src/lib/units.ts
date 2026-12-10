export type UnitScale =
  | 'feet'
  | 'feet_inches'
  | 'meters'
  | 'inches'
  | 'yards'
  | 'centimeters'
  | 'karam';

export type MarlaStandard = 272.25 | 225;

export interface SideInput {
  main: string;
  inches?: string; // Used only when UnitScale === 'feet_inches'
}

export interface TriangleRow {
  id: string;
  s1: SideInput;
  s2: SideInput;
  s3: SideInput;
}

export type TriangleStatus =
  | 'empty'
  | 'incomplete'
  | 'invalid'
  | 'inequality_error'
  | 'valid';

export interface TriangleCalculation {
  id: string;
  status: TriangleStatus;
  aUnit: number;
  bUnit: number;
  cUnit: number;
  aFt: number;
  bFt: number;
  cFt: number;
  semiPerimeterUnit: number;
  semiPerimeterFt: number;
  areaUnit: number;
  areaSqFt: number;
}

export interface TotalAreaBreakdown {
  totalSqFt: number;
  totalSqMeters: number;
  totalSqYards: number;
  totalSqInches: number;
  totalAcres: number;
  totalHectares: number;
  kanalPart: number;
  marlaPart: number;
  sarsaiPart: number;
  totalKanalDecimal: number;
  totalMarlaDecimal: number;
  totalSarsaiDecimal: number;
  validCount: number;
  errorCount: number;
}

export interface SavedPlot {
  id: string;
  title: string;
  clientName?: string;
  clientPhone?: string;
  createdAt: string;
  unit: UnitScale;
  marlaStandard: MarlaStandard;
  triangles: TriangleRow[];
  totalSqFt: number;
  kanalPart: number;
  marlaPart: number;
  sarsaiPart: number;
}

const FEET_PER_METER = 3.280839895013123;
const FEET_PER_INCH = 1 / 12;
const FEET_PER_YARD = 3;
const FEET_PER_CM = 0.03280839895013123;
const FEET_PER_KARAM = 5.5;

export function getUnitMultiplierToFeet(unit: UnitScale): number {
  switch (unit) {
    case 'feet':
    case 'feet_inches':
      return 1;
    case 'meters':
      return FEET_PER_METER;
    case 'inches':
      return FEET_PER_INCH;
    case 'yards':
      return FEET_PER_YARD;
    case 'centimeters':
      return FEET_PER_CM;
    case 'karam':
      return FEET_PER_KARAM;
  }
}

export function parseSideValue(side: SideInput, unit: UnitScale): number {
  const mainVal = parseFloat(side.main);
  const cleanMain = Number.isFinite(mainVal) ? mainVal : 0;

  if (unit === 'feet_inches') {
    const inchVal = parseFloat(side.inches ?? '');
    const cleanInches = Number.isFinite(inchVal) ? inchVal : 0;
    return cleanMain + cleanInches / 12;
  }

  return cleanMain;
}

export function hasAnyInput(side: SideInput, unit: UnitScale): boolean {
  const mainHas = side.main.trim() !== '';
  if (unit === 'feet_inches') {
    return mainHas || (side.inches ?? '').trim() !== '';
  }
  return mainHas;
}

export function calculateTriangleHeron(
  row: TriangleRow,
  unit: UnitScale
): TriangleCalculation {
  const any1 = hasAnyInput(row.s1, unit);
  const any2 = hasAnyInput(row.s2, unit);
  const any3 = hasAnyInput(row.s3, unit);

  if (!any1 && !any2 && !any3) {
    return {
      id: row.id,
      status: 'empty',
      aUnit: 0,
      bUnit: 0,
      cUnit: 0,
      aFt: 0,
      bFt: 0,
      cFt: 0,
      semiPerimeterUnit: 0,
      semiPerimeterFt: 0,
      areaUnit: 0,
      areaSqFt: 0,
    };
  }

  const aUnit = parseSideValue(row.s1, unit);
  const bUnit = parseSideValue(row.s2, unit);
  const cUnit = parseSideValue(row.s3, unit);

  if (!any1 || !any2 || !any3) {
    return {
      id: row.id,
      status: 'incomplete',
      aUnit,
      bUnit,
      cUnit,
      aFt: 0,
      bFt: 0,
      cFt: 0,
      semiPerimeterUnit: 0,
      semiPerimeterFt: 0,
      areaUnit: 0,
      areaSqFt: 0,
    };
  }

  if (aUnit <= 0 || bUnit <= 0 || cUnit <= 0) {
    return {
      id: row.id,
      status: 'invalid',
      aUnit,
      bUnit,
      cUnit,
      aFt: 0,
      bFt: 0,
      cFt: 0,
      semiPerimeterUnit: 0,
      semiPerimeterFt: 0,
      areaUnit: 0,
      areaSqFt: 0,
    };
  }

  // Triangle inequality check
  if (
    aUnit + bUnit <= cUnit ||
    aUnit + cUnit <= bUnit ||
    bUnit + cUnit <= aUnit
  ) {
    return {
      id: row.id,
      status: 'inequality_error',
      aUnit,
      bUnit,
      cUnit,
      aFt: 0,
      bFt: 0,
      cFt: 0,
      semiPerimeterUnit: 0,
      semiPerimeterFt: 0,
      areaUnit: 0,
      areaSqFt: 0,
    };
  }

  const factor = getUnitMultiplierToFeet(unit);
  const aFt = aUnit * factor;
  const bFt = bUnit * factor;
  const cFt = cUnit * factor;

  const sUnit = (aUnit + bUnit + cUnit) / 2;
  const areaUnit = Math.sqrt(
    Math.max(0, sUnit * (sUnit - aUnit) * (sUnit - bUnit) * (sUnit - cUnit))
  );

  const sFt = (aFt + bFt + cFt) / 2;
  const areaSqFt = Math.sqrt(
    Math.max(0, sFt * (sFt - aFt) * (sFt - bFt) * (sFt - cFt))
  );

  return {
    id: row.id,
    status: 'valid',
    aUnit,
    bUnit,
    cUnit,
    aFt,
    bFt,
    cFt,
    semiPerimeterUnit: sUnit,
    semiPerimeterFt: sFt,
    areaUnit,
    areaSqFt,
  };
}

export function calculateTotalBreakdown(
  calcs: TriangleCalculation[],
  marlaStandard: MarlaStandard
): TotalAreaBreakdown {
  let totalSqFt = 0;
  let validCount = 0;
  let errorCount = 0;

  for (const calc of calcs) {
    if (calc.status === 'valid') {
      totalSqFt += calc.areaSqFt;
      validCount += 1;
    } else if (calc.status === 'invalid' || calc.status === 'inequality_error') {
      errorCount += 1;
    }
  }

  const sqftInMarla = marlaStandard;
  const sqftInKanal = sqftInMarla * 20;
  const sqftInSarsai = sqftInMarla / 9;

  let remaining = totalSqFt;
  const kanalPart = Math.floor(remaining / sqftInKanal);
  remaining = remaining % sqftInKanal;

  const marlaPart = Math.floor(remaining / sqftInMarla);
  remaining = remaining % sqftInMarla;

  const sarsaiPart = remaining / sqftInSarsai;

  const totalSqMeters = totalSqFt * 0.09290304;

  return {
    totalSqFt,
    totalSqMeters,
    totalSqYards: totalSqFt / 9,
    totalSqInches: totalSqFt * 144,
    totalAcres: totalSqFt / 43560,
    totalHectares: totalSqMeters / 10000,
    kanalPart,
    marlaPart,
    sarsaiPart,
    totalKanalDecimal: totalSqFt / sqftInKanal,
    totalMarlaDecimal: totalSqFt / sqftInMarla,
    totalSarsaiDecimal: totalSqFt / sqftInSarsai,
    validCount,
    errorCount,
  };
}

export function createEmptyTriangle(index: number): TriangleRow {
  return {
    id: `tri-${Date.now()}-${index}-${Math.random().toString(36).slice(2, 6)}`,
    s1: { main: '', inches: '' },
    s2: { main: '', inches: '' },
    s3: { main: '', inches: '' },
  };
}
