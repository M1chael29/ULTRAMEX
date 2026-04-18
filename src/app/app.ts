import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; // <-- Importamos el inyector de páginas
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer'; // <-- Agrega esta línea

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, RouterOutlet,Footer], // <-- Quitamos Servicios y ponemos RouterOutlet
  templateUrl: './app.html',
})
export class App {
  title = 'APP_ULTRAMEX';
}