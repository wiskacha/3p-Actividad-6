import { Injectable, signal } from '@angular/core';
import { Usuario } from '../modelos/usuario.model';

@Injectable({
  providedIn: 'root',
})
export class UsuarioServicio {
  private mensaje = signal<string>('Saludo');
  private lista_usuarios = signal<Usuario[]>([]);

  getMensaje() {
    return this.mensaje;
  }

  registrarUsuario(usuario: Usuario) {
    if (!usuario.nombre || !usuario.correo)
      this.mensaje.set('El nombre y el correo son obligatorios');

    this.lista_usuarios.update((lista) => [...lista, usuario]);

    this.mensaje.set('Se han guardado correctamente los datos');
    console.log(this.lista_usuarios());
  }
}
