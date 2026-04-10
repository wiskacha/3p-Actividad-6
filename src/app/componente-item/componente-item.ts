import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ComponenteNegocios } from '../componente-negocios/componente-negocios';
import { UsuarioServicio } from '../servicios/usuario-servicio';
import { readonly } from '@angular/forms/signals';

@Component({
  selector: 'app-componente-item',
  imports: [ComponenteNegocios, FormsModule],
  templateUrl: './componente-item.html',
  styleUrl: './componente-item.css',
})
export class ComponenteItem {
  protected readonly title = signal('TecnologiasWeb');

  usuario = {
    nombre: '',
    correo: '',
    edad: null as number | null,
  };

  constructor(public usuarioServicio: UsuarioServicio) {}

  registrar() {
    this.usuarioServicio.registrarUsuario(this.usuario);
  }
  limpiar() {
    this.usuario = {
      nombre: '',
      correo: '',
      edad: null as number | null,
    };
  }
}
