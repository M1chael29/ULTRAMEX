import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // <-- Importamos para la navegación
import { ServiceCard } from '../service-card/service-card';

@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [ServiceCard, RouterLink], // <-- Damos permiso para usar RouterLink
  templateUrl: './servicios.html',
  styleUrls: ['./servicios.css']
})
export class Servicios {
  listaServicios = [
    { titulo: 'MENSAJERÍA Y COURRIER', descripcion: 'Manejamos todo tipo de correspondencia.', icono: 'fa-box' },
    { titulo: 'DISTRIBUCIÓN DE DOCUMENTOS', descripcion: 'Manejamos documentos de alto valor!', icono: 'fa-house' },
    { titulo: 'A NIVEL NACIONAL', descripcion: 'Entregas a nivel departamental y provincial.', icono: 'fa-road' }
  ];

  enviarConsulta() {
    alert('¡Consulta enviada! Aquí programaremos la conexión con el servidor.');
  }
}