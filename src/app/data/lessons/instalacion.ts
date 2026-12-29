import { LessonContent } from '../../models/lesson-content';

export const INSTALACION: LessonContent = {
  introduction:
    'Para desarrollar aplicaciones con Angular necesitamos preparar un ' +
    'entorno que permita crear, compilar y ejecutar nuestros proyectos. ' +
    'En esta lección realizaremos la instalación en Windows.',

  objectives: [
    'Conocer las herramientas necesarias para trabajar con Angular.',
    'Instalar Node.js y Angular CLI.',
    'Comprobar el funcionamiento del entorno de desarrollo.'
  ],

  sections: [
    {
      heading: 'Herramientas y versiones utilizadas',
      paragraphs: [
        'Antes de comenzar, debemos comprobar la compatibilidad entre ' +
        'las versiones de Angular y Node.js.'
      ],
      bullets: [
        'Angular CLI: 22.3.2.',
        'Node.js: 24.24.0 LTS.',
        'npm: 11.21.3.',
        'Git: 2.56.1.windows.1.',
        'Visual Studio Code.',
        'Windows de 64 bits.'
      ],
      note:
        'Estas son las versiones utilizadas en nuestro proyecto. ' +
        'Pueden emplearse otras versiones siempre que sean compatibles.'
    },
    {
      heading: 'Instalación de Node.js',
      paragraphs: [
        'Descargamos una versión LTS compatible desde la página oficial ' +
        'de Node.js y ejecutamos el instalador MSI de Windows de 64 bits.',

        'Una vez instalado, abrimos una nueva terminal y comprobamos ' +
        'las versiones de Node.js y npm.'
      ],
      code: {
        language: 'PowerShell',
        code: `node -v
npm.cmd -v`
      },
      note:
        'Durante la instalación de nuestro entorno, PowerShell bloqueaba ' +
        'la ejecución de npm.ps1. Utilizamos npm.cmd para resolverlo ' +
        'sin modificar la política de ejecución de scripts.'
    },
    {
      heading: 'Instalación de Angular CLI',
      paragraphs: [
        'Angular CLI es la herramienta que utilizaremos para crear, ' +
        'ejecutar y compilar proyectos Angular.',

        'Instalamos globalmente la versión principal 22 y comprobamos ' +
        'que funciona correctamente.'
      ],
      code: {
        language: 'PowerShell',
        code: `npm.cmd install -g @angular/cli@22
ng.cmd version`
      }
    },
    {
      heading: 'Rutas y variables de entorno',
      paragraphs: [
        'La variable PATH permite ejecutar Node.js, npm y Angular CLI ' +
        'desde la terminal sin indicar su ruta completa.',

        'Podemos consultar la ubicación de Node.js y el directorio ' +
        'de instalación global de npm mediante los siguientes comandos.'
      ],
      code: {
        language: 'PowerShell',
        code: `where.exe node
npm.cmd config get prefix`
      },
      note:
        'Los comandos relacionados con una aplicación deben ejecutarse ' +
        'desde el directorio raíz del proyecto.'
    },
    {
      heading: '¿Qué necesita el usuario final?',
      paragraphs: [
        'Node.js y Angular CLI son herramientas necesarias para nuestro ' +
        'entorno de desarrollo. Una vez desplegada la aplicación frontend, ' +
        'el usuario solo necesita un navegador compatible.',

        'Nuestro tutorial almacena el contenido de las lecciones en ' +
        'archivos TypeScript, por lo que no requiere un servidor backend ' +
        'ni una base de datos.'
      ]
    }
  ],

  exercise: {
    question:
      '¿Necesita instalar Node.js un usuario que únicamente quiere ' +
      'acceder a nuestro tutorial publicado?',

    answer:
      'No. Node.js se utiliza durante el desarrollo y la compilación. ' +
      'El usuario puede acceder al tutorial desde su navegador.'
  },

  summary: [
    'Node.js, npm y Angular CLI permiten preparar el entorno de desarrollo.',
    'Debemos utilizar versiones compatibles de las herramientas.',
    'El entorno está preparado para crear nuestra primera aplicación.'
  ],

  references: [
    {
      title: 'Angular - Guía de instalación',
      url: 'https://angular.dev/installation'
    },
    {
      title: 'Angular - Compatibilidad entre versiones',
      url: 'https://angular.dev/reference/versions'
    },
    {
      title: 'Angular CLI - Documentación oficial',
      url: 'https://angular.dev/tools/cli'
    },
    {
      title: 'Node.js - Descarga oficial',
      url: 'https://nodejs.org/es/download'
    }
  ]
};