export type ProductType = 'medicamento' | 'accesorio' | 'servicio';

export interface Producto {
    id: string;
    nombre: string;
    descripcion?: string;
    precio: number;
    tipo: ProductType;
    categoriaId: string;
    imagen?: string;
    stock?: number;
}