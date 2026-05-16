import { BikeRack } from '../types';

/** Five bike rack locations around UC Davis core campus. */
export const BIKE_RACKS: BikeRack[] = [
  {
    id: 'rack-001',
    name: 'Memorial Union',
    coordinates: [-121.7490, 38.5421],
    isActive: true,
  },
  {
    id: 'rack-002',
    name: 'Shields Library',
    coordinates: [-121.7499, 38.5395],
    isActive: true,
  },
  {
    id: 'rack-003',
    name: 'The Silo',
    coordinates: [-121.7549, 38.5403],
    isActive: true,
  },
  {
    id: 'rack-004',
    name: 'Kemper Hall',
    coordinates: [-121.7581, 38.5358],
    isActive: true,
  },
  {
    id: 'rack-005',
    name: 'ARC',
    coordinates: [-121.7619, 38.5343],
    isActive: true,
  },
];
