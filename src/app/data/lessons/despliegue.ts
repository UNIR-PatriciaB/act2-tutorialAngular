import { LessonContent } from '../../models/lesson-content';

export const DESPLIEGUE: LessonContent = {
  introduction:
    'Una vez desarrollada una aplicación Angular, debemos compilarla, ' +
    'comprobar su funcionamiento y preparar los archivos necesarios ' +
    'para publicarla en un entorno accesible desde internet.',

  objectives: [
    'Comprender el proceso de compilación de Angular.',
    'Conocer la integración del proyecto mediante Git.',
    'Preparar una aplicación para su despliegue.'
  ],

  sections: [
    {
      heading: 'Desarrollo y producción',
      paragraphs: [
        'Durante el desarrollo utilizamos ng serve para ejecutar ' +
        'la aplicación y comprobar los cambios realizados.',

        'En producción utilizamos una versión compilada y optimizada ' +
        'de la aplicación, preparada para su publicación.'
      ],
      bullets: [
        'Desarrollo: edición y comprobación del código fuente.',
        'Producción: distribución de los archivos compilados.'
      ]
    },
    {
      heading: 'Compilación de la aplicación',
      paragraphs: [
        'El comando ng build transforma el código TypeScript, procesa ' +
        'las plantillas y genera los recursos necesarios para ejecutar ' +
        'la aplicación en el navegador.'
      ],
      code: {
        language: 'PowerShell',
        code: `ng.cmd build --configuration production`
      },
      note:
        'Los archivos generados se encuentran normalmente en ' +
        'dist/act2-tutorial/browser. La ubicación depende de la ' +
        'configuración del proyecto.'
    },
    {
      heading: 'Integración y control de versiones',
      paragraphs: [
        'Git permite registrar los cambios realizados durante el ' +
        'desarrollo y facilita la colaboración y el mantenimiento ' +
        'del proyecto.'
      ],
      code: {
        language: 'PowerShell',
        code: `git status
git diff
git add src
git commit -m "Actualizar contenidos del tutorial"`
      },
      note:
        'Antes de registrar los cambios debemos comprobar los archivos ' +
        'modificados. No es necesario incluir node_modules en el repositorio.'
    },
    {
      heading: 'Comprobación de la aplicación',
      paragraphs: [
        'Antes de publicar una aplicación debemos comprobar que ' +
        'las funcionalidades principales funcionan correctamente.'
      ],
      bullets: [
        'Verificar que la compilación finaliza sin errores.',
        'Comprobar la navegación entre las lecciones.',
        'Revisar las demostraciones interactivas.',
        'Comprobar los estilos en diferentes tamaños de pantalla.',
        'Ejecutar las pruebas automatizadas disponibles.'
      ],
      code: {
        language: 'PowerShell',
        code: `ng.cmd test`
      }
    },
    {
      heading: 'Despliegue de la aplicación',
      paragraphs: [
        'Nuestro tutorial es una aplicación frontend que puede ' +
        'publicarse en un alojamiento estático sin instalar un backend.',

        'Para publicarlo debemos utilizar los archivos generados ' +
        'durante la compilación y configurar correctamente las rutas.'
      ],
      bullets: [
        'Seleccionar un servicio de alojamiento.',
        'Publicar los archivos compilados.',
        'Configurar la ruta base si se publica en un subdirectorio.',
        'Comprobar el acceso directo a las rutas de las lecciones.'
      ],
      note:
        'Las aplicaciones SPA necesitan que las rutas internas puedan ' +
        'resolverse mediante index.html o una estrategia de navegación ' +
        'compatible con el alojamiento utilizado.'
    }
  ],

  exercise: {
    question:
      '¿Qué diferencia existe entre ng serve y ng build?',

    answer:
      'ng serve ejecuta un servidor de desarrollo local, mientras que ' +
      'ng build genera los archivos compilados necesarios para publicar ' +
      'la aplicación.'
  },

  summary: [
    'La compilación genera una versión de la aplicación preparada para su distribución.',
    'Git facilita el control de versiones y la integración del código.',
    'El despliegue permite acceder a la aplicación desde un navegador.'
  ],

  references: [
    {
      title: 'Angular - Building applications',
      url: 'https://angular.dev/tools/cli/build'
    },
    {
      title: 'Angular - Deployment',
      url: 'https://angular.dev/tools/cli/deployment'
    },
    {
      title: 'Angular - Testing',
      url: 'https://angular.dev/guide/testing'
    }
  ]
};