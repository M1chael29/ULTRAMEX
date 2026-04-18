import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-service-card',
  standalone: true,
  templateUrl: './service-card.html',
  styleUrls: ['./service-card.css'] // <-- Quítale los '//'
})
export class ServiceCard { // <-- Este es el nombre corto de la clase
  @Input() titulo: string = '';
  @Input() descripcion: string = '';
  @Input() icono: string = '';
}