import { Component } from '@angular/core';

@Component({
  selector: 'app-contacto',
  standalone: true,
  templateUrl: './contacto.html',
  styleUrls: ['./contacto.css']
})
export class Contacto {
  // Aquí más adelante pueden agregar la lógica para enviar el correo real
  enviarMensaje() {
    alert('¡Formulario simulado con éxito! Aquí conectaremos el envío de correos.');
  }
}