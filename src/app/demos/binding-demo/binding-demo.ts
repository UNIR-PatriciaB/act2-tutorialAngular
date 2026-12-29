import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-binding-demo',
  imports: [FormsModule],
  templateUrl: './binding-demo.html',
  styleUrl: './binding-demo.css'
})
export class BindingDemo {
  protected readonly contador = signal(0);

  protected nombre = '';

  incrementar(): void {
    this.contador.update(valor => valor + 1);
  }

  disminuir(): void {
    this.contador.update(valor => Math.max(0, valor - 1));
  }

  reiniciar(): void {
    this.contador.set(0);
  }

  limpiarNombre(): void {
    this.nombre = '';
  }
}
