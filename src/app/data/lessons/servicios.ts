import { LessonContent } from '../../models/lesson-content';

export const SERVICIOS: LessonContent = {
  introduction:
    'Los servicios permiten separar la lógica de una aplicación de sus ' +
    'componentes visuales. Mediante la inyección de dependencias, Angular ' +
    'facilita el acceso a funcionalidades y datos compartidos.',

  objectives: [
    'Comprender la finalidad de los servicios en Angular.',
    'Conocer el funcionamiento de la inyección de dependencias.',
    'Compartir información entre diferentes componentes.'
  ],

  sections: [
    {
      heading: '¿Qué es un servicio?',
      paragraphs: [
        'Un servicio es una clase que permite centralizar funcionalidades ' +
        'que pueden ser utilizadas por diferentes componentes.'
      ],
      bullets: [
        'Gestionar el acceso a los datos.',
        'Compartir información entre componentes.',
        'Realizar peticiones a servicios externos.',
        'Reutilizar la lógica de la aplicación.'
      ],
      note:
        'En nuestro proyecto, TutorialService centraliza el acceso ' +
        'a los contenidos y a la información de las lecciones.'
    },
    {
      heading: 'Creación de un servicio',
      paragraphs: [
        'Angular CLI permite generar servicios mediante el comando ' +
        'generate service.'
      ],
      code: {
        language: 'PowerShell',
        code: `ng.cmd generate service services/avisos`
      }
    },
    {
      heading: 'Definición de un servicio',
      paragraphs: [
        'El decorador @Injectable permite utilizar una clase como ' +
        'dependencia. La opción providedIn: root proporciona el servicio ' +
        'desde el inyector raíz de la aplicación.'
      ],
      code: {
        language: 'TypeScript',
        code: `import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AvisosService {

  readonly mensaje = signal('');

  actualizarMensaje(valor: string): void {
    this.mensaje.set(valor);
  }
}`
      },
      note:
        'Diferentes componentes pueden acceder a la misma instancia ' +
        'del servicio cuando utilizan el proveedor raíz.'
    },
    {
      heading: 'Inyección de dependencias',
      paragraphs: [
        'La inyección de dependencias permite obtener una instancia ' +
        'de un servicio sin tener que crearla manualmente mediante new.',

        'En nuestro componente Lesson utilizamos inject() para ' +
        'obtener una instancia de TutorialService.'
      ],
      code: {
        language: 'TypeScript',
        code: `import { inject } from '@angular/core';
import { TutorialService } from '../../services/tutorial.service';

// Dentro de la clase Lesson

private readonly tutorial = inject(TutorialService);`
      }
    },
    {
      heading: 'Aplicación práctica en nuestro tutorial',
      paragraphs: [
        'El componente Lesson consulta el servicio para obtener ' +
        'la información y los contenidos de la lección seleccionada.',

        'De esta forma, el componente se encarga de la presentación ' +
        'y el servicio centraliza el acceso a los datos.'
      ],
      code: {
        language: 'TypeScript',
        code: `protected readonly lesson = computed(() =>
  this.tutorial.getLesson(this.id())
);

protected readonly content = computed(() =>
  this.tutorial.getContent(this.id())
);`
      }
    }
  ],

  exercise: {
    question:
      '¿Qué ventaja tiene utilizar TutorialService en lugar de ' +
      'almacenar el contenido de las lecciones dentro del componente Lesson?',

    answer:
      'Permite separar el acceso a los datos de la presentación, ' +
      'reutilizar la información desde distintos componentes y ' +
      'facilitar el mantenimiento de la aplicación.'
  },

  summary: [
    'Los servicios centralizan datos y funcionalidades reutilizables.',
    'La inyección de dependencias permite obtener servicios mediante inject().',
    'Separar la lógica de la presentación mejora la organización del código.'
  ],

  references: [
    {
      title: 'Angular - Creating and using services',
      url: 'https://angular.dev/guide/di/creating-and-using-services'
    },
    {
      title: 'Angular - Defining dependency providers',
      url: 'https://angular.dev/guide/di/dependency-injection-providers'
    },
    {
      title: 'Angular - Injectable',
      url: 'https://angular.dev/api/core/Injectable'
    }
  ]
};