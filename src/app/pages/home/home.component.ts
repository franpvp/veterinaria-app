import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Banner, CarouselComponent } from '../../components/carousel/carousel.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, CarouselComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  banners: Banner[] = [
    {
      title: '20% OFF en Atención Médica',
      subtitle: 'Promoción por invierno',
      img: 'https://images.unsplash.com/photo-1559163499-413811fb2344?q=80&w=1200&auto=format&fit=crop',
      cta: { text: 'Agendar', link: '/appointments' }
    },
    {
      title: 'Medicamentos esenciales',
      subtitle: 'Todo para el cuidado de tu mascota',
      img: 'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?q=80&w=1200&auto=format&fit=crop',
      cta: { text: 'Ver Tienda', link: '/shop' }
    }
  ];
}