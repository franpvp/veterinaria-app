import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';        // 👈 necesario para ngModel
import { Router, RouterLink } from '@angular/router';
import { Cliente } from '../../models/cliente.model';
import { DataService } from '../../services/data.service';
import { CartService } from '../../services/carrito.service';

@Component({
  selector: 'app-citas',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './citas.component.html',
  styleUrl: './citas.component.css'
})
export class CitasComponent {
  clients: Cliente[] = [];
  petsByClient: any[] = [];

  constructor(
    private fb: FormBuilder,
    public data: DataService,
    private cart: CartService
  ) {}

  form = this.fb.group({
    fecha: ['', Validators.required],
    hora: ['', Validators.required],
    clientId: ['', Validators.required],
    petIds: this.fb.array([], Validators.required),
    motivo: ['']
  });

  ngOnInit() {
    this.data.clients$.subscribe(l => this.clients = l);
  }

  get petsFA(): FormArray { return this.form.get('petIds') as FormArray; }

  onClientChange() {
    const id = this.form.value.clientId as string;
    if (!id) { this.petsByClient = []; this.petsFA.clear(); return; }
    this.petsByClient = this.data.getPetsByClient(id);
    this.petsFA.clear();
  }

  togglePet(id: string, checked: boolean) {
    const arr = this.petsFA;
    if (checked) { arr.push(this.fb.control(id)); }
    else {
      const idx = arr.controls.findIndex(c => c.value === id);
      if (idx >= 0) arr.removeAt(idx);
    }
  }

  book() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v = this.form.value;

    this.data.createAppointment({
      fecha: v.fecha!, hora: v.hora!,
      clientId: v.clientId!, petIds: v.petIds as string[],
      motivo: v.motivo || undefined,
      costoConsulta: this.data.COSTO_CONSULTA
    });

    // Añade la consulta al carrito
    this.cart.addConsultaFija(this.data.COSTO_CONSULTA);

    alert('Cita agendada ✅ y consulta añadida al carrito.');
    this.form.reset(); this.petsByClient = []; this.petsFA.clear();
  }
}
