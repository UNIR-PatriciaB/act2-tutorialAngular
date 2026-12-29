import { LessonContent } from '../../models/lesson-content';

export const HOLA_MUNDO: LessonContent = {
  introduction:
    'Una vez preparado el entorno de desarrollo, crearemos nuestra ' +
    'primera aplicación Angular, la ejecutaremos en el navegador ' +
    'y modificaremos su componente principal.',

  objectives: [
    'Crear un proyecto mediante Angular CLI.',
    'Ejecutar la aplicación en un servidor de desarrollo local.',
    'Modificar el componente principal y su plantilla HTML.'
  ],

  sections: [
    {
      heading: '1. Creación del proyecto',
      paragraphs: [
        'Angular CLI permite generar automáticamente la estructura ' +
        'inicial de una aplicación mediante el comando ng new.'
      ],
      code: {
        language: 'PowerShell',
        code: `ng.cmd new act2-tutorial`
      },
      note:
        'act2-tutorial es el nombre de nuestro proyecto. Si ya existe, ' +
        'no es necesario volver a crearlo.'
    },
    {
      heading: '2. Configuración inicial',
      paragraphs: [
        'Durante la creación de nuestro proyecto seleccionamos ' +
        'las siguientes opciones de configuración:'
      ],
      bullets: [
        'Analíticas de uso: desactivadas.',
        'Hojas de estilo: CSS.',
        'SSR y SSG: desactivados.',
        'Integración con herramientas de inteligencia artificial: ninguna.'
      ],
      note:
        'Hemos elegido una aplicación renderizada en el cliente, ' +
        'ya que nuestro tutorial puede publicarse mediante alojamiento estático.'
    },
    {
      heading: '3. Apertura y ejecución del proyecto',
      paragraphs: [
        'Una vez creado el proyecto, accedemos a su directorio raíz, ' +
        'lo abrimos con Visual Studio Code e iniciamos el servidor ' +
        'de desarrollo.'
      ],
      code: {
        language: 'PowerShell',
        code: `cd act2-tutorial
code .
ng.cmd serve`
      },
      bullets: [
        'Abrimos el navegador y accedemos a http://localhost:4200.',
        'Mantenemos la terminal abierta mientras desarrollamos.',
        'Para detener el servidor pulsamos Ctrl + C.'
      ]
    },
    {
      heading: '4. Modificación del componente principal',
      paragraphs: [
        'El componente raíz se encuentra en src/app/app.ts. ' +
        'Definiremos una señal llamada title que contiene el nombre ' +
        'de nuestra aplicación.'
      ],
      code: {
        language: 'TypeScript',
        code: `import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Angular desde 0');
}`
      }
    },
    {
      heading: '5. Nuestra primera plantilla HTML',
      paragraphs: [
        'Modificamos el archivo src/app/app.html para mostrar ' +
        'un mensaje de bienvenida y el valor definido en TypeScript.'
      ],
      code: {
        language: 'HTML',
        code: `<h1>¡Hola Mundo!</h1>
<p>Bienvenido a {{ title() }}</p>

<router-outlet></router-outlet>`
      },
      note:
        'Al guardar los cambios, el servidor de desarrollo actualiza ' +
        'la aplicación en el navegador. La expresión {{ title() }} ' +
        'permite mostrar el valor de la señal en la plantilla.'
    }
  ],

  exercise: {
    question:
      '¿Qué archivos debemos modificar para cambiar el título ' +
      'de nuestra primera aplicación?',

    answer:
      'Definimos el valor de title en app.ts y lo mostramos ' +
      'mediante la interpolación {{ title() }} en app.html.'
  },

  summary: [
    'Angular CLI permite crear y ejecutar proyectos Angular.',
    'El servidor de desarrollo permite visualizar los cambios en el navegador.',
    'Los componentes conectan la lógica TypeScript con las plantillas HTML.'
  ],

  references: [
    {
      title: 'Angular CLI - Creación de proyectos',
      url: 'https://angular.dev/cli/new'
    },
    {
      title: 'Angular - Hello World',
      url: 'https://angular.dev/tutorials/first-app/01-hello-world'
    },
    {
      title: 'Angular - Servidor de desarrollo',
      url: 'https://angular.dev/tools/cli/serve'
    }
  ]
};