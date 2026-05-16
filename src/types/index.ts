export interface BikeRack {
  id: string;
  name: string;
  /** [longitude, latitude] — Mapbox convention */
  coordinates: [number, number];
  creatureId?: string;
  isActive: boolean;
}

export type Rarity = 'common' | 'uncommon' | 'rare' | 'legendary';

export interface Creature {
  id: string;
  name: string;
  rarity: Rarity;
  imageUrl: string;
  description: string;
  /** Probability (0–1) that a scan attempt succeeds */
  captureRate: number;
}

export interface Player {
  id: string;
  username: string;
  email: string;
  captures: Capture[];
  totalPoints: number;
  rank?: number;
}

export interface Capture {
  id: string;
  playerId: string;
  creatureId: string;
  bikeRackId: string;
  capturedAt: Date;
  points: number;
}
