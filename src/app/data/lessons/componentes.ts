import { LessonContent } from '../../models/lesson-content';

export const COMPONENTES: LessonContent = {
  introduction:
    'Los componentes son las unidades fundamentales de una aplicación ' +
    'Angular. Permiten dividir la interfaz en elementos reutilizables ' +
    'que combinan lógica TypeScript, plantillas HTML y estilos CSS.',

  objectives: [
    'Comprender la programación orientada a componentes.',
    'Crear componentes y relacionar sus archivos TypeScript, HTML y CSS.',
    'Reutilizar componentes y utilizar estructuras de control.'
  ],

  sections: [
    {
      heading: 'Programación orientada a componentes',
      paragraphs: [
        'Una aplicación puede construirse combinando componentes ' +
        'más pequeños, cada uno con una responsabilidad determinada.'
      ],
      bullets: [
        'Modularidad: división de la aplicación en unidades funcionales.',
        'Reutilización: uso de un mismo componente en diferentes lugares.',
        'Encapsulación: cada componente gestiona su lógica y presentación.',
        'Bajo acoplamiento: reducción de dependencias innecesarias.',
        'Alta cohesión: agrupación de funcionalidades relacionadas.'
      ],
      note:
        'Nuestro tutorial utiliza un único componente Lesson para ' +
        'mostrar el contenido de las trece lecciones.'
    },
    {
      heading: 'Creación de un componente',
      paragraphs: [
        'Angular CLI permite generar automáticamente los archivos ' +
        'necesarios para desarrollar un componente.'
      ],
      code: {
        language: 'PowerShell',
        code: `ng.cmd generate component demos/tarjeta`
      },
      bullets: [
        'tarjeta.ts: lógica y configuración.',
        'tarjeta.html: plantilla visual.',
        'tarjeta.css: estilos propios.',
        'tarjeta.spec.ts: pruebas automatizadas.'
      ]
    },
    {
      heading: 'Lógica y configuración del componente',
      paragraphs: [
        'El decorador @Component proporciona a Angular la configuración ' +
        'del componente. La clase TypeScript contiene sus propiedades ' +
        'y métodos.'
      ],
      code: {
        language: 'TypeScript',
        code: `import { Component } from '@angular/core';

@Component({
  selector: 'app-tarjeta',
  templateUrl: './tarjeta.html',
  styleUrl: './tarjeta.css'
})
export class Tarjeta {
  protected readonly titulo = 'Curso de Angular';

  protected readonly descripcion =
    'Aprende desarrollo de aplicaciones web.';

  protected readonly temas = [
    'Componentes',
    'Plantillas',
    'Servicios'
  ];
}`
      },
      bullets: [
        'selector: elemento HTML que identifica al componente.',
        'templateUrl: ubicación de su plantilla.',
        'styleUrl: ubicación de sus estilos.',
        'imports: elementos que necesita utilizar en su plantilla.'
      ]
    },
    {
      heading: 'Plantillas y estructuras de control',
      paragraphs: [
        'La plantilla HTML puede acceder a las propiedades del componente ' +
        'mediante interpolación y generar contenido dinámico.'
      ],
      code: {
        language: 'HTML',
        code: `<article class="tarjeta">
  <h2>{{ titulo }}</h2>

  @if (descripcion) {
    <p>{{ descripcion }}</p>
  }

  <ul>
    @for (tema of temas; track tema) {
      <li>{{ tema }}</li>
    } @empty {
      <li>No hay contenidos disponibles.</li>
    }
  </ul>
</article>`
      },
      bullets: [
        '@if: muestra contenido si se cumple una condición.',
        '@for: recorre una colección de datos.',
        'track: identifica los elementos de la colección.',
        '@empty: muestra contenido cuando la colección está vacía.'
      ]
    },
    {
      heading: 'Estilos del componente',
      paragraphs: [
        'Cada componente puede disponer de una hoja de estilos propia. ' +
        'Angular utiliza por defecto la encapsulación emulada para ' +
        'limitar el alcance de estos estilos.'
      ],
      code: {
        language: 'CSS',
        code: `:host {
  display: block;
}

.tarjeta {
  padding: 1rem;
  border: 1px solid #d5dce5;
  background-color: #f8fafc;
}

.tarjeta h2 {
  margin-top: 0;
  color: #172033;
}`
      }
    },
    {
      heading: 'Importación y reutilización',
      paragraphs: [
        'Los componentes standalone pueden importar directamente ' +
        'otros componentes mediante el array imports, sin necesidad ' +
        'de declararlos en un NgModule.'
      ],
      code: {
        language: 'TypeScript',
        code: `import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Tarjeta } from './demos/tarjeta/tarjeta';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Tarjeta],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}`
      },
      note:
        'Una vez importado, podemos utilizar el selector ' +
        '<app-tarjeta></app-tarjeta> en la plantilla del componente ' +
        'padre tantas veces como sea necesario, sin duplicar su código.'
    }
  ],

  exercise: {
    question:
      'Si una aplicación necesita mostrar diez tarjetas con la misma ' +
      'estructura visual, ¿debemos crear diez componentes diferentes?',

    answer:
      'No. Podemos crear un único componente reutilizable e incorporarlo ' +
      'varias veces en la aplicación, proporcionando diferentes datos ' +
      'a cada instancia.'
  },

  summary: [
    'Los componentes combinan lógica, plantillas y estilos.',
    'Las estructuras @if y @for permiten generar contenido dinámico.',
    'La reutilización reduce la duplicación de código y facilita el mantenimiento.'
  ],

  references: [
    {
      title: 'Angular - Anatomía de un componente',
      url: 'https://angular.dev/guide/components'
    },
    {
      title: 'Angular CLI - Generación de componentes',
      url: 'https://angular.dev/cli/generate/component'
    },
    {
      title: 'Angular - Plantillas',
      url: 'https://angular.dev/guide/templates'
    },
    {
      title: 'Angular - Control de flujo',
      url: 'https://angular.dev/guide/templates/control-flow'
    }
  ]
};