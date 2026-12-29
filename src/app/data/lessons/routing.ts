import { LessonContent } from '../../models/lesson-content';

export const ROUTING: LessonContent = {
  introduction:
    'Angular Router permite navegar entre diferentes vistas de una ' +
    'aplicación sin recargar completamente la página. En nuestro tutorial ' +
    'utilizamos este mecanismo para acceder a las distintas lecciones.',

  objectives: [
    'Comprender la navegación en una aplicación SPA.',
    'Definir rutas y utilizar RouterOutlet y RouterLink.',
    'Obtener parámetros de navegación desde un componente.'
  ],

  sections: [
    {
      heading: 'Navegación en una SPA',
      paragraphs: [
        'Una Single Page Application carga un documento HTML inicial ' +
        'y actualiza su contenido al navegar entre diferentes vistas.',

        'Angular Router relaciona las direcciones URL con los componentes ' +
        'que deben mostrarse en cada momento.'
      ],
      note:
        'Nuestro tutorial utiliza el mismo componente Lesson para ' +
        'mostrar todas las lecciones mediante diferentes rutas.'
    },
    {
      heading: 'Definición de rutas',
      paragraphs: [
        'Las rutas se definen en el archivo app.routes.ts. ' +
        'Cada ruta relaciona una dirección con un componente.'
      ],
      code: {
        language: 'TypeScript',
        code: `import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Lesson } from './pages/lesson/lesson';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'leccion/:id', component: Lesson }
];`
      },
      bullets: [
        'path: dirección asociada a la ruta.',
        'component: componente que debe mostrarse.',
        ':id: parámetro dinámico de la ruta.'
      ]
    },
    {
      heading: 'Visualización mediante RouterOutlet',
      paragraphs: [
        'RouterOutlet indica el lugar de la plantilla donde Angular ' +
        'mostrará el componente correspondiente a la ruta activa.'
      ],
      code: {
        language: 'HTML',
        code: `<router-outlet></router-outlet>`
      },
      note:
        'El menú lateral puede permanecer visible mientras cambia ' +
        'el componente mostrado en el área principal.'
    },
    {
      heading: 'Parámetros de las rutas',
      paragraphs: [
        'Los parámetros permiten utilizar una misma ruta para mostrar ' +
        'diferentes contenidos. En nuestro caso, id identifica la lección.',

        'Angular permite vincular los parámetros con las entradas ' +
        'del componente mediante withComponentInputBinding().'
      ],
      code: {
        language: 'TypeScript',
        code: `// En el componente Lesson

readonly id = input.required<string>();

protected readonly lesson = computed(() =>
  this.tutorial.getLesson(this.id())
);`
      },
      bullets: [
        '/leccion/introduccion: muestra la lección 1.',
        '/leccion/comunicacion: muestra la lección 7.',
        '/leccion/routing: muestra la lección 9.'
      ],
      note:
        'La vinculación de parámetros con las entradas se habilita ' +
        'mediante provideRouter(routes, withComponentInputBinding()).'
    },
    {
      heading: 'Navegación mediante RouterLink',
      paragraphs: [
        'RouterLink permite crear enlaces que utilizan el sistema ' +
        'de navegación de Angular sin recargar el documento.'
      ],
      code: {
        language: 'HTML',
        code: `<a routerLink="/">Inicio</a>

<a [routerLink]="['/leccion', 'servicios']">
  Servicios e inyección de dependencias
</a>

<a [routerLink]="['/leccion', 'routing']">
  Routing y navegación
</a>`
      },
      note:
        'Para utilizar RouterLink debemos importarlo en el componente ' +
        'que contiene estos enlaces.'
    }
  ],

  exercise: {
    question:
      '¿Por qué nuestro tutorial necesita un único componente Lesson ' +
      'para mostrar diferentes lecciones?',

    answer:
      'Porque la ruta leccion/:id permite identificar la lección ' +
      'seleccionada. El componente utiliza ese parámetro para consultar ' +
      'sus contenidos y mostrarlos mediante una plantilla común.'
  },

  summary: [
    'Angular Router permite navegar sin recargar completamente la página.',
    'RouterOutlet muestra el componente asociado a la ruta activa.',
    'Los parámetros permiten reutilizar componentes con diferentes datos.'
  ],

  references: [
    {
      title: 'Angular - Routing',
      url: 'https://angular.dev/guide/routing'
    },
    {
      title: 'Angular - Route parameters',
      url: 'https://angular.dev/guide/routing/common-router-tasks'
    },
    {
      title: 'Angular - RouterOutlet',
      url: 'https://angular.dev/api/router/RouterOutlet'
    }
  ]
};