export type LocalityLevel = 'REGION' | 'DEPARTEMENT' | 'ARRONDISSEMENT';

export interface Locality {
  id: string;
  name: string;
  level: LocalityLevel;
  parentId: string | null;
  latitude: number;
  longitude: number;
  approximate: boolean;
}
