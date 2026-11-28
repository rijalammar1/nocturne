import type { Table } from '../types';

export const TABLES: Table[] = [
  { id: 'V1', name: 'V1', zone: 'VIP', x: -9, z: -5, capacity: 10, minSpend: 6_000_000 },
  { id: 'V2', name: 'V2', zone: 'VIP', x: -9, z: 0, capacity: 10, minSpend: 6_000_000 },
  { id: 'V3', name: 'V3', zone: 'VIP', x: -9, z: 5, capacity: 8, minSpend: 5_000_000 },
  { id: 'S1', name: 'S1', zone: 'Stage', x: -4, z: -7.5, capacity: 8, minSpend: 8_000_000 },
  { id: 'S2', name: 'S2', zone: 'Stage', x: 4, z: -7.5, capacity: 8, minSpend: 8_000_000 },
  { id: 'F1', name: 'F1', zone: 'Floor', x: -4, z: 6, capacity: 6, minSpend: 3_000_000 },
  { id: 'F2', name: 'F2', zone: 'Floor', x: 0, z: 7, capacity: 6, minSpend: 3_000_000 },
  { id: 'F3', name: 'F3', zone: 'Floor', x: 4, z: 6, capacity: 6, minSpend: 3_000_000 },
  { id: 'B1', name: 'B1', zone: 'Bar', x: 9, z: -4, capacity: 4, minSpend: 2_000_000 },
  { id: 'B2', name: 'B2', zone: 'Bar', x: 9, z: 0, capacity: 4, minSpend: 2_000_000 },
  { id: 'B3', name: 'B3', zone: 'Bar', x: 9, z: 4, capacity: 4, minSpend: 2_000_000 },
];
