import { LessonContent } from '../../models/lesson-content';

export const CONCLUSIONES: LessonContent = {
  introduction:
    'A lo largo de este tutorial hemos desarrollado una aplicación ' +
    'Angular desde la preparación del entorno hasta su compilación ' +
    'para producción, aplicando los principales conceptos del framework.',

  objectives: [
    'Identificar los conocimientos adquiridos durante el tutorial.',
    'Valorar la arquitectura utilizada en nuestro proyecto.',
    'Reconocer posibles ampliaciones de la aplicación.'
  ],

  sections: [
    {
      heading: 'Conocimientos adquiridos',
      paragraphs: [
        'Durante el desarrollo de esta plataforma educativa hemos ' +
        'aplicado los fundamentos de Angular en un proyecto real.'
      ],
      bullets: [
        'Creación y configuración de proyectos con Angular CLI.',
        'Programación mediante componentes y TypeScript.',
        'Data binding y comunicación entre componentes.',
        'Servicios e inyección de dependencias.',
        'Routing y navegación.',
        'Formularios reactivos y validación.',
        'Signals y gestión del estado.',
        'Compilación para producción.'
      ]
    },
    {
      heading: 'Valoración del proyecto',
      paragraphs: [
        'Una de las principales ventajas de nuestra aplicación es ' +
        'la reutilización del componente Lesson para presentar ' +
        'diferentes contenidos mediante una plantilla común.',

        'También hemos separado los datos, los servicios y los ' +
        'componentes visuales, facilitando la incorporación de ' +
        'nuevas funcionalidades y el mantenimiento del código.'
      ],
      note:
        'Este tutorial constituye un ejemplo práctico de programación ' +
        'orientada a componentes desarrollado con Angular.'
    },
    {
      heading: 'Resultado de la compilación',
      paragraphs: [
        'La compilación de producción realizada durante el desarrollo ' +
        'del proyecto ha finalizado correctamente.'
      ],
      bullets: [
        'Tiempo de compilación: 8,23 segundos.',
        'Tamaño total generado: 353,73 kB.',
        'Tamaño estimado de transferencia: 91,85 kB.'
      ],
      note:
        'Estos resultados corresponden a una compilación concreta del ' +
        'proyecto y pueden variar al modificar la aplicación.'
    },
    {
      heading: 'Posibles ampliaciones',
      paragraphs: [
        'Aunque la aplicación cumple su finalidad didáctica, ' +
        'podría ampliarse incorporando nuevas funcionalidades.'
      ],
      bullets: [
        'Seguimiento del progreso de los alumnos.',
        'Almacenamiento de información mediante un backend.',
        'Integración con servicios y API REST.',
        'Ampliación de las pruebas automatizadas.'
      ]
    }
  ],

  exercise: {
    question:
      '¿Qué ventajas ha aportado Angular al desarrollo de nuestro tutorial?',

    answer:
      'La reutilización de componentes, la separación de responsabilidades, ' +
      'la navegación entre vistas y la posibilidad de crear una interfaz ' +
      'dinámica y organizada.'
  },

  summary: [
    'Hemos desarrollado una aplicación Angular aplicando sus conceptos fundamentales.',
    'La arquitectura basada en componentes facilita la reutilización y el mantenimiento.',
    'El proyecto ha sido compilado correctamente y está preparado para la siguiente fase de despliegue.'
  ],

  references: [
    {
      title: 'Documentación oficial de Angular',
      url: 'https://angular.dev/docs'
    },
    {
      title: 'Angular - Tutoriales',
      url: 'https://angular.dev/tutorials'
    }
  ]
};