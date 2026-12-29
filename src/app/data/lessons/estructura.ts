import { LessonContent } from '../../models/lesson-content';

export const ESTRUCTURA: LessonContent = {
  introduction:
    'Angular organiza el código fuente y los archivos de configuración ' +
    'de forma que resulte más sencillo desarrollar y mantener una aplicación. ' +
    'En esta lección conoceremos esta estructura y los fundamentos de TypeScript.',

  objectives: [
    'Identificar los principales archivos y directorios de Angular.',
    'Comprender los fundamentos de TypeScript.',
    'Organizar el código mediante clases, interfaces y módulos.'
  ],

  sections: [
    {
      heading: 'Estructura de un proyecto Angular',
      paragraphs: [
        'Angular CLI genera una estructura inicial que separa ' +
        'el código fuente, las dependencias y la configuración.'
      ],
      code: {
        language: 'Texto',
        code: `act2-tutorial/
├── node_modules/
├── public/
├── src/
│   ├── app/
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── angular.json
├── package.json
├── package-lock.json
└── tsconfig.json`
      },
      bullets: [
        'src: código fuente de la aplicación.',
        'public: recursos estáticos, como imágenes.',
        'node_modules: dependencias instaladas.',
        'angular.json: configuración del proyecto Angular.',
        'package.json: dependencias y comandos disponibles.',
        'package-lock.json: versiones concretas de las dependencias.',
        'tsconfig.json: configuración de TypeScript.'
      ]
    },
    {
      heading: 'Arranque de la aplicación',
      paragraphs: [
        'El archivo index.html contiene el elemento app-root, ' +
        'donde Angular muestra el componente principal.',

        'En main.ts se inicia la aplicación mediante bootstrapApplication.'
      ],
      code: {
        language: 'TypeScript',
        code: `import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));`
      },
      bullets: [
        'app.config.ts: configuración y proveedores.',
        'app.routes.ts: rutas de navegación.',
        'app.ts: lógica del componente principal.',
        'app.html: plantilla del componente principal.',
        'app.css: estilos del componente principal.',
        'styles.css: estilos globales.'
      ]
    },
    {
      heading: 'Fundamentos de TypeScript',
      paragraphs: [
        'TypeScript amplía JavaScript mediante un sistema de tipos ' +
        'que ayuda a detectar errores durante el desarrollo.',

        'Permite definir tipos de variables, parámetros y valores ' +
        'devueltos por las funciones.'
      ],
      code: {
        language: 'TypeScript',
        code: `const nombre: string = 'Angular desde 0';
const totalLecciones: number = 13;
let completado: boolean = false;

function calcularProgreso(
  completadas: number,
  total: number
): number {
  return total > 0
    ? (completadas / total) * 100
    : 0;
}

const progreso = calcularProgreso(3, 13);`
      },
      note:
        'El código TypeScript se transforma en JavaScript ' +
        'durante la compilación.'
    },
    {
      heading: 'Interfaces e importación de módulos',
      paragraphs: [
        'Las interfaces definen la estructura que deben cumplir ' +
        'los objetos. En nuestro proyecto utilizamos LessonContent ' +
        'para establecer un formato común para todas las lecciones.',

        'Mediante export e import podemos compartir estas ' +
        'definiciones entre diferentes archivos.'
      ],
      code: {
        language: 'TypeScript',
        code: `// models/lesson-content.ts

export interface LessonContent {
  introduction: string;
  objectives: string[];
}

// Desde data/lessons/estructura.ts

import { LessonContent } from '../../models/lesson-content';`
      },
      note:
        'La interfaz mostrada es una versión simplificada del modelo ' +
        'utilizado en nuestro tutorial.'
    },
    {
      heading: 'Clases y programación orientada a objetos',
      paragraphs: [
        'Las clases permiten agrupar propiedades y métodos relacionados. ' +
        'Angular las utiliza para definir componentes y servicios.'
      ],
      code: {
        language: 'TypeScript',
        code: `class Curso {
  titulo: string = 'Angular desde 0';
  totalLecciones: number = 13;

  obtenerDescripcion(): string {
    return this.titulo + ' - ' +
      this.totalLecciones + ' lecciones';
  }
}

const curso = new Curso();`
      }
    },
    {
      heading: 'Organización de nuestro proyecto',
      paragraphs: [
        'En nuestro tutorial hemos separado los contenidos, los modelos, ' +
        'los servicios y los componentes visuales para facilitar ' +
        'el mantenimiento de la aplicación.'
      ],
      code: {
        language: 'Texto',
        code: `src/app/
├── components/
├── data/
│   ├── course.ts
│   └── lessons/
├── demos/
├── models/
├── services/
├── layout/
├── pages/
├── app.ts
├── app.html
├── app.css
├── app.config.ts
└── app.routes.ts`
      },
      bullets: [
        'data: contenidos e índice de las lecciones.',
        'models: estructuras de datos.',
        'services: acceso a la información y lógica reutilizable.',
        'components y demos: componentes y ejemplos interactivos.',
        'layout: distribución visual de la aplicación.',
        'pages: vistas asociadas a las rutas.'
      ]
    }
  ],

  exercise: {
    question:
      '¿Qué ventaja tiene utilizar la interfaz LessonContent ' +
      'para definir el contenido de todas las lecciones?',

    answer:
      'Permite comprobar que todas las lecciones siguen una estructura ' +
      'común, facilitando la detección de errores y la reutilización ' +
      'de una misma plantilla HTML.'
  },

  summary: [
    'Angular separa el código fuente de los archivos de configuración.',
    'TypeScript facilita la detección de errores mediante el tipado estático.',
    'Las interfaces, clases y módulos ayudan a organizar el código.'
  ],

  references: [
    {
      title: 'Angular - Estructura de archivos',
      url: 'https://angular.dev/reference/configs/file-structure'
    },
    {
      title: 'TypeScript - Tipos de datos',
      url: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html'
    },
    {
      title: 'TypeScript - Módulos',
      url: 'https://www.typescriptlang.org/docs/handbook/2/modules.html'
    }
  ]
};