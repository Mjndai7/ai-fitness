// resources/js/types.ts

export interface Activity {
  id: number;
  category: string;
  details: string;
  meta?: Record<string, any>;
  dietId?: number;
  challengeId?: number;
  createdAt?: string;
  updatedAt: string;
}

export interface ActivityFormData {
  category: 'food' | 'workout';
  details: string;
  meta: string;
  dietId: number | null;
  challengeId: number | null;
}