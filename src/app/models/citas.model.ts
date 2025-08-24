export interface Cita {
  id: string;
  fecha: string;
  hora: string;
  clientId: string;
  petIds: string[];
  motivo?: string;
  costoConsulta: number
  estado: 'agendada' | 'completada' | 'cancelada';
}