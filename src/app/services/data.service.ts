import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { HttpClient } from '@angular/common/http';

export interface Client {
  id: string;
  rut: string;
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno?: string;
  edad?: number;
  email?: string;
  telefono?: string;
  direccion?: string;
}
export interface Pet {
  id: string;
  clientId: string;
  nombre: string;
  especie: 'Perro' | 'Gato' | 'Ave' | 'Reptil' | 'Otro';
  raza?: string;
  edadAnios?: number;
  pesoKg?: number;
}
export type ProductType = 'medicamento' | 'accesorio' | 'servicio';
export interface Product {
  id: string;
  nombre: string;
  descripcion?: string;
  precio: number;
  tipo: ProductType;
  categoriaId: string;
  imagen?: string;
  stock?: number;
}
export interface Category {
  id: string;
  nombre: string;
  tipo: 'medicamento' | 'accesorio';
}
export interface Appointment {
  id: string;
  fecha: string;
  hora: string;
  clientId: string;
  petIds: string[];
  motivo?: string;
  costoConsulta: number;
  estado: 'agendada' | 'completada' | 'cancelada';
}
export interface InvoiceLine {
  productId?: string;
  descripcion: string;
  cantidad: number;
  precioUnitario: number;
  total: number;
}
export interface Invoice {
  id: string;
  clientId: string;
  appointmentId?: string;
  fechaISO: string;
  lineas: InvoiceLine[];
  subtotal: number;
  impuestos: number;
  total: number;
}

/** ==== Utils locales ==== */
function genId(): string {
  // Suficiente para demo (evita dependencia de 'uuid')
  return 'id-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
}
function readLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch { return fallback; }
}
function writeLS<T>(key: string, data: T) {
  try { localStorage.setItem(key, JSON.stringify(data)); } catch {}
}

@Injectable({ providedIn: 'root' })
export class DataService {
  /** Precio fijo de consulta (puedes cambiarlo) */
  readonly COSTO_CONSULTA = 15000;

  private kClients = 'vet_clients';
  private kPets = 'vet_pets';
  private kAppointments = 'vet_appointments';
  private kInvoices = 'vet_invoices';

  clients$ = new BehaviorSubject<Client[]>(readLS<Client[]>(this.kClients, []));
  pets$ = new BehaviorSubject<Pet[]>(readLS<Pet[]>(this.kPets, []));
  appointments$ = new BehaviorSubject<Appointment[]>(readLS<Appointment[]>(this.kAppointments, []));
  invoices$ = new BehaviorSubject<Invoice[]>(readLS<Invoice[]>(this.kInvoices, []));

  products$ = new BehaviorSubject<Product[]>([]);
  categories$ = new BehaviorSubject<Category[]>([]);

  constructor(private http: HttpClient) {
    // Carga de assets con fallback si no existen los JSON
    this.http.get<Product[]>('assets/products.json').subscribe({
      next: d => this.products$.next(d),
      error: () => this.products$.next([
        { id: 'p1', nombre: 'Antiparasitario X', precio: 8990, tipo: 'medicamento', categoriaId: 'cat-antiparasitarios' },
        { id: 'p3', nombre: 'Collar Reflectante', precio: 6990, tipo: 'accesorio',   categoriaId: 'cat-collares' }
      ])
    });

    this.http.get<Category[]>('assets/categories.json').subscribe({
      next: d => this.categories$.next(d),
      error: () => this.categories$.next([
        { id: 'cat-antiparasitarios', nombre: 'Antiparasitarios', tipo: 'medicamento' },
        { id: 'cat-collares',         nombre: 'Collares',         tipo: 'accesorio' }
      ])
    });
  }

  /** ==== Clients ==== */
  upsertClient(c: Omit<Client, 'id'> & { id?: string }): Client {
    const list = [...this.clients$.value];
    const id = c.id || genId();
    const idx = list.findIndex(x => x.id === id);
    const obj: Client = { ...c, id } as Client;
    if (idx >= 0) list[idx] = obj; else list.push(obj);
    writeLS(this.kClients, list); this.clients$.next(list);
    return obj;
  }

  /** ==== Pets ==== */
  upsertPet(p: Omit<Pet, 'id'> & { id?: string }): Pet {
    const list = [...this.pets$.value];
    const id = p.id || genId();
    const idx = list.findIndex(x => x.id === id);
    const obj: Pet = { ...p, id } as Pet;
    if (idx >= 0) list[idx] = obj; else list.push(obj);
    writeLS(this.kPets, list); this.pets$.next(list);
    return obj;
  }

  getPetsByClient(clientId: string) { return this.pets$.value.filter(p => p.clientId === clientId); }

  /** ==== Appointments ==== */
  createAppointment(a: Omit<Appointment, 'id' | 'estado'>): Appointment {
    const list = [...this.appointments$.value];
    const obj: Appointment = { id: genId(), estado: 'agendada', ...a };
    list.push(obj);
    writeLS(this.kAppointments, list); this.appointments$.next(list);
    return obj;
  }

  /** ==== Invoices ==== */
  addInvoice(inv: Invoice) {
    const list = [...this.invoices$.value, inv];
    writeLS(this.kInvoices, list); this.invoices$.next(list);
  }
}