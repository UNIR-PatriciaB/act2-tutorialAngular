import { LessonContent } from '../../models/lesson-content';

export const INTRODUCCION: LessonContent = {
  introduction:
    'Angular es un framework de código abierto, mantenido por Google, ' +
    'que permite desarrollar aplicaciones web interactivas mediante ' +
    'una arquitectura basada en componentes reutilizables.',

  objectives: [
    'Comprender qué es Angular y para qué se utiliza.',
    'Conocer las tecnologías en las que se apoya.',
    'Identificar sus ventajas y limitaciones.'
  ],

  sections: [
    {
      heading: '¿Para qué sirve Angular?',
      paragraphs: [
        'Angular permite desarrollar aplicaciones cuya interfaz se actualiza ' +
        'en función de las acciones del usuario y del estado de la aplicación.',

        'Se utiliza en plataformas educativas, aplicaciones empresariales, ' +
        'tiendas electrónicas y paneles de administración.'
      ],
      note:
        'En nuestro tutorial utilizamos Angular para reutilizar una misma ' +
        'plantilla y mostrar el contenido de diferentes lecciones.'
    },
    {
      heading: 'Tecnologías utilizadas',
      paragraphs: [
        'Angular se apoya en las tecnologías fundamentales del desarrollo web.'
      ],
      bullets: [
        'TypeScript: define la lógica y el comportamiento de los componentes.',
        'HTML: establece la estructura de las vistas.',
        'CSS: controla la presentación visual.',
        'JavaScript: permite ejecutar en el navegador el código generado.'
      ]
    },
    {
      heading: 'Prerrequisitos',
      paragraphs: [
        'Para comenzar es recomendable tener conocimientos básicos de HTML, ' +
        'CSS, JavaScript y programación.'
      ],
      bullets: [
        'Node.js y npm.',
        'Angular CLI.',
        'Un editor de código, como Visual Studio Code.',
        'Un navegador web moderno.'
      ]
    },
    {
      heading: 'Ventajas y limitaciones',
      paragraphs: [
        'La principal ventaja de Angular es que permite organizar aplicaciones ' +
        'mediante componentes reutilizables, facilitando su mantenimiento.'
      ],
      bullets: [
        'Reutilización de código y separación de responsabilidades.',
        'Herramientas integradas de navegación y formularios.',
        'Detección anticipada de errores mediante TypeScript.',
        'Mayor curva de aprendizaje que el desarrollo web tradicional.',
        'Complejidad innecesaria en algunos proyectos pequeños.'
      ]
    }
  ],

  exercise: {
    question:
      '¿Por qué utilizar Angular para desarrollar este tutorial en lugar ' +
      'de crear trece páginas HTML independientes?',

    answer:
      'Porque permite reutilizar un mismo componente de lección, ' +
      'centralizar los contenidos y evitar la duplicación de código.'
  },

  summary: [
    'Angular permite desarrollar aplicaciones web interactivas.',
    'Su arquitectura se basa en componentes reutilizables.',
    'Facilita la organización y el mantenimiento del código.'
  ],

  references: [
    {
      title: 'Documentación oficial de Angular',
      url: 'https://angular.dev/docs'
    },
    {
      title: 'Instalación de Angular',
      url: 'https://angular.dev/installation'
    },
    {
      title: 'Compatibilidad de versiones',
      url: 'https://angular.dev/reference/versions'
    }
  ]
};