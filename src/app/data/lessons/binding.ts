import { LessonContent } from '../../models/lesson-content';

export const BINDING: LessonContent = {
  introduction:
    'El data binding permite conectar los datos de un componente ' +
    'TypeScript con su plantilla HTML, actualizar la interfaz y ' +
    'responder a las acciones del usuario.',

  objectives: [
    'Comprender la vinculación entre componentes y plantillas.',
    'Utilizar interpolación, property binding y event binding.',
    'Implementar la vinculación bidireccional de datos.'
  ],

  sections: [
    {
      heading: 'Mecanismos de data binding',
      paragraphs: [
        'Angular proporciona diferentes mecanismos para mostrar datos, ' +
        'controlar propiedades HTML y gestionar eventos.'
      ],
      bullets: [
        'Interpolación {{ }}: muestra el valor de una expresión.',
        'Property binding [ ]: vincula una propiedad con una expresión.',
        'Event binding ( ): ejecuta una acción cuando ocurre un evento.'
      ],
      code: {
        language: 'HTML',
        code: `<p>Valor actual: {{ contador() }}</p>

<button (click)="incrementar()">
  Incrementar
</button>

<button
  (click)="disminuir()"
  [disabled]="contador() === 0">
  Disminuir
</button>`
      }
    },
    {
      heading: 'Gestión de eventos desde TypeScript',
      paragraphs: [
        'Los métodos asociados a los botones se definen en la clase ' +
        'TypeScript del componente. En nuestro ejemplo utilizamos ' +
        'una señal para almacenar el contador.'
      ],
      code: {
        language: 'TypeScript',
        code: `protected readonly contador = signal(0);

incrementar(): void {
  this.contador.update(valor => valor + 1);
}

disminuir(): void {
  this.contador.update(valor => Math.max(0, valor - 1));
}`
      },
      note:
        'La función signal se importa desde @angular/core. ' +
        'Estudiaremos las señales con mayor profundidad en la lección 11.'
    },
    {
      heading: 'Two-way binding',
      paragraphs: [
        'La vinculación bidireccional permite sincronizar los datos ' +
        'del componente con un campo de la interfaz en ambos sentidos.'
      ],
      code: {
        language: 'HTML',
        code: `<input type="text" [(ngModel)]="nombre">

<p>Hola, {{ nombre }}</p>`
      }
    },
    {
      heading: 'Configuración de FormsModule',
      paragraphs: [
        'Para utilizar ngModel en un componente standalone debemos ' +
        'importar FormsModule e incorporarlo al array imports.'
      ],
      code: {
        language: 'TypeScript',
        code: `import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ejemplo',
  imports: [FormsModule],
  templateUrl: './ejemplo.html'
})
export class Ejemplo {
  nombre = '';
}`
      }
    },
    {
      heading: 'Demostración práctica',
      paragraphs: [
        'La demostración interactiva de esta lección combina los ' +
        'cuatro mecanismos de data binding estudiados.'
      ],
      bullets: [
        'Incrementa y disminuye el contador.',
        'Comprueba que no admite valores negativos.',
        'Reinicia el contador.',
        'Introduce tu nombre y observa cómo se actualiza el saludo.',
        'Limpia el nombre y comprueba la actualización del campo.'
      ]
    }
  ],

  exercise: {
    question:
      '¿Qué mecanismo permite sincronizar el contenido de un campo ' +
      'de texto con una propiedad del componente en ambos sentidos?',

    answer:
      'El two-way binding mediante [(ngModel)], importando FormsModule ' +
      'en el componente.'
  },

  summary: [
    'El data binding conecta los datos del componente con su plantilla.',
    'La interpolación, property binding y event binding permiten ' +
    'crear interfaces interactivas.',
    'Two-way binding sincroniza los datos en ambos sentidos.'
  ],

  references: [
    {
      title: 'Angular - Data binding',
      url: 'https://angular.dev/guide/templates/binding'
    },
    {
      title: 'Angular - Event listeners',
      url: 'https://angular.dev/guide/templates/event-listeners'
    },
    {
      title: 'Angular - Two-way binding',
      url: 'https://angular.dev/guide/templates/two-way-binding'
    }
  ]
};