import { Component, signal, computed } from '@angular/core';

@Component({
  selector: 'app-signals-demo',
  imports: [],
  templateUrl: './signals-demo.html',
  styleUrl: './signals-demo.css'
})
export class SignalsDemo {

  protected readonly total = 13;

  protected readonly completadas = signal(7);

  protected readonly progreso = computed(() =>
    Math.round((this.completadas() / this.total) * 100)
  );

  actualizarProgreso(event: Event): void {
    const input = event.target as HTMLInputElement;

    this.completadas.set(input.valueAsNumber);
  }

}