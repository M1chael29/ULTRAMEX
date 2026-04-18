import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // <-- 1. Importamos la herramienta de rutas

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink], // <-- 2. Le damos permiso al HTML de usarla
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class Header {
  // 3. Cambiamos la lista por "objetos" que tienen el nombre y la ruta
  menu = [
    { nombre: 'Inicio', ruta: '/' },
    { nombre: 'Servicios', ruta: '/servicios' },
    { nombre: 'Nosotros', ruta: '/nosotros' },
    { nombre: 'Red Nacional', ruta: '/red-nacional' },
    { nombre: 'Contacto', ruta: '/contacto' }
  ];

  abrirAccesos() {
    alert('¡El botón de Accesos funciona perfectamente! 🚀');
  }
}