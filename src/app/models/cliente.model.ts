export interface Cliente {
    id: string;
    rut: string;
    nombre: string;
    apellidoPaterno: string;
    apellidoMaterno?: string;
    edad?: number;
    email?: string;
    telefono?: string;
}