export enum UserRole {
  ADMIN = 'admin',
  USER = 'user'
}

export enum UserStatus {
  PENDING = 'pending_approval',
  APPROVED = 'approved',
  DORMANT = 'dormant'
}

export interface Character {
  id: string;
  name: string;
  jobClass: string;
}

export interface User {
  id: string;
  jnId: string; // Unique Login ID
  email: string; // For recovery
  role: UserRole;
  status: UserStatus;
  points: number;
  lastLogin: Date;
  characters: Character[];
}

export interface Boss {
  id: string;
  name: string;
  difficulty: string;
  imageUrl: string;
  drops: Item[];
}

export interface Item {
  id: string;
  name: string;
  pointCost: number;
  imageUrl: string;
}

export interface Vote {
  id: string;
  bossId: string;
  startTime: Date;
  endTime: Date;
  voteDeadline: Date;
  participants: VoteParticipant[];
  isArchived: boolean;
}

export interface VoteParticipant {
  userId: string;
  characterId: string; // Which character they are bringing
  wantedItems: string[]; // Item IDs
}

export interface RaidParty {
  id: string;
  bossId: string;
  date: Date;
  members: {
    userId: string;
    characterId: string;
    itemsObtained: string[];
  }[];
  isFinalized: boolean;
}

export interface PointLog {
  id: string;
  userId: string;
  jnId: string;
  change: number;
  reason: string; // e.g., "Raid: Molten Core", "Item Purchase"
  timestamp: Date;
  relatedRaidId?: string;
}

export interface Notification {
  id: string;
  userId: string;
  message: string;
  change?: number;
  read: boolean;
  timestamp: Date;
}