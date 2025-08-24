import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { RegistroComponent } from './pages/registro/registro.component';
import { CarritoComponent } from './pages/carrito/carrito.component';
import { ContactoComponent } from './pages/contacto/contacto.component';
import { GestionMascotasComponent } from './pages/gestion-mascotas/gestion-mascotas.component';
import { AdminComponent } from './pages/admin/admin.component';
import { GestionCitasComponent } from './pages/gestion-citas/gestion-citas.component';
import { GestionClientesComponent } from './pages/gestion-clientes/gestion-clientes.component';
import { GestionHistorialComponent } from './pages/gestion-historial/gestion-historial.component';
import { GestionFacturasComponent } from './pages/gestion-facturas/gestion-facturas.component';
import { GestionInventarioComponent } from './pages/gestion-inventario/gestion-inventario.component';
import { LoginComponent } from './pages/login/login.component';

export const routes: Routes = [
    { path: '', component: HomeComponent, pathMatch: 'full' },
    { path: 'home', component: HomeComponent },
    { path: 'login', component: LoginComponent },
    { path: 'registro', component: RegistroComponent },
    { path: 'carrito', component: CarritoComponent },
    { path: 'contacto', component: ContactoComponent },
    { path: 'gestion-mascotas', component: GestionMascotasComponent },
    { path: 'admin', component: AdminComponent },
    { path: 'gestion-citas', component: GestionCitasComponent },
    { path: 'gestion-clientes', component: GestionClientesComponent },
    { path: 'gestion-historial', component: GestionHistorialComponent },
    { path: 'gestion-facturas', component: GestionFacturasComponent },
    { path: 'gestion-inventario', component: GestionInventarioComponent },

    { path: '**', component: HomeComponent }

];

