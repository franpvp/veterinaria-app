import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface ItemCarrito {
  id: string;             // productId o 'consulta'
  nombre: string;
  precio: number;
  cantidad: number;
  tipo?: string;          // 'medicamento' | 'accesorio' | 'servicio'
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private key = 'vet_cart';
  private _items$ = new BehaviorSubject<ItemCarrito[]>(this.read());
  items$ = this._items$.asObservable();

  private read(): ItemCarrito[] {
    try {
      const raw = localStorage.getItem(this.key);
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  }
  private persist(items: ItemCarrito[]) {
    try { localStorage.setItem(this.key, JSON.stringify(items)); } catch {}
  }
  private next(items: ItemCarrito[]) {
    this.persist(items);
    this._items$.next(items);
  }

  addProduct(p: { id: string; nombre: string; precio: number; tipo?: string }, qty = 1) {
    const items = [...this._items$.value];
    const idx = items.findIndex(i => i.id === p.id);
    if (idx >= 0) items[idx].cantidad += qty;
    else items.push({ id: p.id, nombre: p.nombre, precio: p.precio, cantidad: qty, tipo: p.tipo });
    this.next(items);
  }

  addConsultaFija(monto: number) {
    const id = 'consulta';
    const items = [...this._items$.value];
    const idx = items.findIndex(i => i.id === id);
    if (idx >= 0) items[idx].cantidad += 1;
    else items.push({ id, nombre: 'Consulta Veterinaria', precio: monto, cantidad: 1, tipo: 'servicio' });
    this.next(items);
  }

  updateQuantity(id: string, qty: number) {
    const items = this._items$.value.map(i => i.id === id ? { ...i, cantidad: Math.max(1, qty) } : i);
    this.next(items);
  }

  remove(id: string) { this.next(this._items$.value.filter(i => i.id !== id)); }
  clear() { this.next([]); }

  get subtotal() { return this._items$.value.reduce((s, i) => s + i.precio * i.cantidad, 0); }
}