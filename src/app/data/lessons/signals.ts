import { LessonContent } from '../../models/lesson-content';

export const SIGNALS: LessonContent = {
  introduction:
    'El estado de una aplicación representa los datos que pueden cambiar ' +
    'durante su utilización. Angular utiliza señales para gestionar estos ' +
    'cambios de forma reactiva y actualizar la interfaz.',

  objectives: [
    'Comprender el concepto de estado y reactividad.',
    'Crear y modificar señales mediante signal().',
    'Obtener valores derivados y reaccionar a los cambios.'
  ],

  sections: [
    {
      heading: 'Estado y reactividad',
      paragraphs: [
        'El estado de una aplicación está formado por los datos que ' +
        'determinan su comportamiento y el contenido de su interfaz.'
      ],
      bullets: [
        'El valor de un contador.',
        'El contenido de un campo de texto.',
        'La lección seleccionada.',
        'La respuesta recibida desde otro componente.'
      ],
      note:
        'Los ejemplos interactivos de nuestro tutorial utilizan ' +
        'señales para gestionar parte de su estado.'
    },
    {
      heading: 'Creación y modificación de señales',
      paragraphs: [
        'La función signal() permite crear un valor reactivo. ' +
        'Para consultar su contenido utilizamos paréntesis.'
      ],
      code: {
        language: 'TypeScript',
        code: `import { signal } from '@angular/core';

const contador = signal(0);

contador.set(5);

contador.update(valor => valor + 1);

console.log(contador()); // 6`
      },
      bullets: [
        'signal(): crea una señal con un valor inicial.',
        'set(): sustituye su valor.',
        'update(): modifica el valor a partir del anterior.'
      ]
    },
    {
      heading: 'Valores derivados mediante computed()',
      paragraphs: [
        'Una señal calculada permite obtener un valor a partir de otras ' +
        'señales. Angular vuelve a calcular ese valor cuando es necesario ' +
        'si cambian sus dependencias.'
      ],
      code: {
        language: 'TypeScript',
        code: `import { signal, computed } from '@angular/core';

const completadas = signal(3);
const total = 13;

const progreso = computed(() =>
  Math.round((completadas() / total) * 100)
);

completadas.set(7);

console.log(progreso()); // 54`
      },
      note:
        'Las señales calculadas son de solo lectura y no permiten ' +
        'modificar directamente su valor mediante set() o update().'
    },
    {
      heading: 'Reaccionar a cambios mediante effect()',
      paragraphs: [
        'La función effect() permite ejecutar acciones relacionadas ' +
        'con los cambios de las señales que consulta.'
      ],
      code: {
        language: 'TypeScript',
        code: `// Dentro de un componente Angular

constructor() {
  effect(() => {
    console.log('Lección actual:', this.id());
  });
}`
      },
      note:
        'Utilizamos computed() para calcular valores derivados y ' +
        'effect() para efectos secundarios, como registrar información. ' +
        'La función effect se importa desde @angular/core.'
    },
    {
      heading: 'Aplicación práctica en nuestro tutorial',
      paragraphs: [
        'En el componente Lesson, computed() permite obtener el ' +
        'contenido correspondiente a la lección seleccionada.'
      ],
      code: {
        language: 'TypeScript',
        code: `readonly id = input.required<string>();

protected readonly content = computed(() =>
  this.tutorial.getContent(this.id())
);`
      },
      note:
        'Al cambiar el identificador de la lección, el contenido se ' +
        'actualiza sin tener que modificar manualmente la plantilla.'
    }
  ],

  exercise: {
    question:
      'Si queremos calcular automáticamente el porcentaje de lecciones ' +
      'completadas cuando cambia su número, ¿qué función debemos utilizar?',

    answer:
      'Debemos utilizar computed(), ya que el porcentaje es un valor ' +
      'derivado que depende del número de lecciones completadas.'
  },

  summary: [
    'signal() permite representar valores reactivos.',
    'set() y update() modifican el estado de una señal.',
    'computed() obtiene valores derivados y effect() ejecuta efectos secundarios.'
  ],

  references: [
    {
      title: 'Angular - Signals',
      url: 'https://angular.dev/guide/signals'
    },
    {
      title: 'Angular - Reactivity with signals',
      url: 'https://angular.dev/essentials/signals'
    },
    {
      title: 'Angular - Reacting to signal changes',
      url: 'https://angular.dev/tutorials/signals/10-reacting-to-signal-changes-with-effect'
    }
  ]
};