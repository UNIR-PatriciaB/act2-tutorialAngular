import { LessonContent } from '../../models/lesson-content';

export const COMMUNICATION: LessonContent = {
  introduction:
    'Los componentes Angular pueden intercambiar información y comunicar ' +
    'eventos. Esta comunicación permite construir aplicaciones modulares ' +
    'sin acceder directamente al estado interno de otros componentes.',

  objectives: [
    'Comprender la relación entre componentes padre e hijo.',
    'Enviar información mediante input().',
    'Comunicar eventos mediante output().'
  ],

  sections: [
    {
      heading: 'Comunicación entre componentes',
      paragraphs: [
        'Cuando un componente incorpora otro en su plantilla, se establece ' +
        'una relación entre padre e hijo.'
      ],
      bullets: [
        'Padre a hijo: envío de datos mediante input().',
        'Hijo a padre: comunicación de eventos mediante output().'
      ],
      note:
        'En nuestra demostración, CommunicationDemo actúa como padre ' +
        'y MessageChild como hijo.'
    },
    {
      heading: 'Definición del componente hijo',
      paragraphs: [
        'La función input() permite recibir información del padre. ' +
        'La función output() permite emitir eventos personalizados.'
      ],
      code: {
        language: 'TypeScript',
        code: `import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-message-child',
  templateUrl: './message-child.html',
  styleUrl: './message-child.css'
})
export class MessageChild {
  message = input<string>('');

  response = output<string>();

  sendResponse(): void {
    this.response.emit('Mensaje recibido correctamente.');
  }
}`
      }
    },
    {
      heading: 'Vinculación desde el componente padre',
      paragraphs: [
        'El padre utiliza property binding para enviar información ' +
        'al hijo y event binding para recibir sus eventos.'
      ],
      code: {
        language: 'HTML',
        code: `<app-message-child
  [message]="message()"
  (response)="receiveResponse($event)">
</app-message-child>`
      },
      bullets: [
        '[message]: envía el mensaje al componente hijo.',
        '(response): escucha el evento emitido por el hijo.',
        '$event: contiene los datos enviados mediante el evento.'
      ]
    },
    {
      heading: 'Gestión de la respuesta',
      paragraphs: [
        'El componente padre almacena los mensajes mediante señales ' +
        'y actualiza su estado cuando recibe una respuesta.'
      ],
      code: {
        language: 'TypeScript',
        code: `message = signal('Hola desde el padre');

response = signal('');

receiveResponse(value: string): void {
  this.response.set(value);
}

clearResponse(): void {
  this.response.set('');
}`
      }
    },
    {
      heading: 'Decoradores tradicionales',
      paragraphs: [
        'Angular también permite la comunicación mediante los ' +
        'decoradores @Input y @Output junto con EventEmitter. ' +
        'En nuestro proyecto utilizamos las funciones input() y output().'
      ],
      code: {
        language: 'TypeScript',
        code: `import { Input, Output, EventEmitter }
  from '@angular/core';

@Input() message = '';

@Output() response = new EventEmitter<string>();`
      }
    },
    {
      heading: 'Demostración práctica',
      paragraphs: [
        'La demostración interactiva permite comprobar la comunicación ' +
        'entre dos componentes independientes.'
      ],
      bullets: [
        'Modifica el mensaje del componente padre.',
        'Comprueba que el mensaje del hijo se actualiza.',
        'Pulsa Responder al padre.',
        'Observa la respuesta recibida y pulsa Limpiar respuesta.'
      ]
    }
  ],

  exercise: {
    question:
      '¿Qué mecanismos permiten enviar datos del padre al hijo ' +
      'y comunicar eventos del hijo al padre?',

    answer:
      'Utilizamos input() junto con property binding para enviar datos ' +
      'y output() junto con event binding para comunicar eventos.'
  },

  summary: [
    'Los componentes pueden intercambiar información mediante entradas y salidas.',
    'input() permite recibir datos del componente padre.',
    'output() permite comunicar eventos al componente padre.'
  ],

  references: [
    {
      title: 'Angular - Accepting data with input properties',
      url: 'https://angular.dev/guide/components/inputs'
    },
    {
      title: 'Angular - Custom events with outputs',
      url: 'https://angular.dev/guide/components/outputs'
    }
  ]
};