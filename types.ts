
export interface Exercise {
  id: string;
  orden: number;
  ejercicio: string;
  serie1: string;
  serie2: string;
  serie3: string;
  nota1: string;
  nota2: string;
  mediaUrl?: string; // Base64 data URL for images/gifs
}

export interface Routine {
  id: string;
  name: string;
  exercises: Exercise[];
}
