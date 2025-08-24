export interface Mascota {
    id: string;
    clientId: string;
    nombre: string;
    especie: 'Perro' | 'Gato' | 'Ave' | 'Reptil' | 'Otro';
    raza?: string;
    edad?: number;
    peso?: number;
}