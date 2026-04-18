import { Component } from '@angular/core';

@Component({
  selector: 'app-red-nacional',
  standalone: true,
  templateUrl: './red-nacional.html',
  styleUrls: ['./red-nacional.css'] 
})
export class RedNacional {
  
  sucursales = [
    {
      titulo: 'CASA MATRIZ: SANTA CRUZ',
      direccion: 'Calle Bolivar 580 entre Avaroa y Campero',
      telefonos: '708 92835 – 3396361 – 3396362',
      email: 'info@pakex.com.bo'
    },
    {
      titulo: 'REGIONAL LA PAZ',
      direccion: 'Av. Mariscal Santa Cruz Nro. 1322 Esq. Almirante Grau Edif Mariscal Santa Cruz PISO 2 OF 6',
      telefonos: '706 74537 – 2900301 – 2900298',
      email: 'atnlpb@pakex.com.bo'
    },
    {
      titulo: 'REGIONAL COCHABAMBA',
      direccion: 'Calle J. DE LA REZA Nro. 225 entre Junín y Hamiraya',
      telefonos: '708 16775 – 4520596 – 4520597',
      email: 'atncbb@pakex.com.bo'
    }
  ];

}