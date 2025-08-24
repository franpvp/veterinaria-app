import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormArray } from '@angular/forms';
import { validarRut } from '../../services/rut.util';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.css'
})
export class RegistroComponent {
  constructor(private fb: FormBuilder, private data: DataService) {}

  form = this.fb.group({
    rut: ['', [Validators.required]],
    nombre: ['', [Validators.required]],
    apellidoPaterno: ['', [Validators.required]],
    apellidoMaterno: [''],
    edad: [null],
    email: ['', []],
    telefono: [''],
    direccion: [''],
    mascotas: this.fb.array([])
  });

  get mascotas(): FormArray { return this.form.get('mascotas') as FormArray; }

  addMascota() {
    this.mascotas.push(this.fb.group({
      nombre: ['', Validators.required],
      especie: ['Perro', Validators.required],
      raza: [''],
      edadAnios: [null],
      pesoKg: [null]
    }));
  }

  removeMascota(i: number) { this.mascotas.removeAt(i); }

  save() {
    const f = this.form.value;
    if (!f || this.form.invalid) { this.form.markAllAsTouched(); return; }

    if (!validarRut(f.rut!)) { alert('RUT inválido'); return; }

    const client = this.data.upsertClient({
      rut: f.rut!, nombre: f.nombre!, apellidoPaterno: f.apellidoPaterno!,
      apellidoMaterno: f.apellidoMaterno || undefined,
      edad: f.edad || undefined, email: f.email || undefined,
      telefono: f.telefono || undefined, direccion: f.direccion || undefined
    });

    this.mascotas.value.forEach((m: any) => {
      if (!m) return;
      this.data.upsertPet({
        clientId: client.id,
        nombre: m.nombre, especie: m.especie,
        raza: m.raza || undefined,
        edadAnios: m.edadAnios || undefined,
        pesoKg: m.pesoKg || undefined
      });
    });

    alert('Registro guardado ✅');
    this.form.reset();
    this.mascotas.clear();
  }
}
