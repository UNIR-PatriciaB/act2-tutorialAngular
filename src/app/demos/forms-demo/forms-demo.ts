import { Component, signal } from '@angular/core';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-forms-demo',
  imports: [ReactiveFormsModule],
  templateUrl: './forms-demo.html',
  styleUrl: './forms-demo.css'
})
export class FormsDemo {

  protected readonly formulario = new FormGroup({
    tema: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    comentario: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(10)
      ]
    })
  });

  protected readonly resultado = signal('');

  enviar(): void {
    if (this.formulario.invalid) {
      return;
    }

    const datos = this.formulario.getRawValue();

    this.resultado.set(
      datos.tema + ': ' + datos.comentario
    );
  }

  limpiar(): void {
    this.formulario.reset();
    this.resultado.set('');
  }

}