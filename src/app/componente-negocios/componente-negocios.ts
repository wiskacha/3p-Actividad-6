import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-componente-negocios',
  imports: [],
  templateUrl: './componente-negocios.html',
  styleUrl: './componente-negocios.css',
})
export class ComponenteNegocios {
  nombre = signal('Salteñas TIKI');
  categoria = signal('Comida');
  ubicacion = signal('Blanco Galindo KM11');
}
