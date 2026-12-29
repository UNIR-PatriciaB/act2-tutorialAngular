export interface LessonInfo {
  id: string;
  number: number;
  title: string;
}

export interface CourseBlock {
  title: string;
  lessons: LessonInfo[];
}

export const COURSE_BLOCKS: CourseBlock[] = [
  {
    title: '1. Justificación del framework',
    lessons: [
      { id: 'introduccion', number: 1, title: 'Introducción a Angular' }
    ]
  },
  {
    title: '2. Instalación',
    lessons: [
      { id: 'instalacion', number: 2, title: 'Preparación del entorno' }
    ]
  },
  {
    title: '3. Primeros pasos',
    lessons: [
      { id: 'hola-mundo', number: 3, title: 'Nuestro primer Hola Mundo' }
    ]
  },
  {
    title: '4. Utilización del framework',
    lessons: [
      { id: 'estructura', number: 4, title: 'Estructura y TypeScript' },
      { id: 'componentes', number: 5, title: 'Componentes y plantillas' },
      { id: 'binding', number: 6, title: 'Data binding y eventos' }
    ]
  },
  {
    title: '5. Funcionamiento del framework',
    lessons: [
      { id: 'comunicacion', number: 7, title: 'Comunicación entre componentes' },
      { id: 'servicios', number: 8, title: 'Servicios e inyección de dependencias' },
      { id: 'routing', number: 9, title: 'Routing y navegación' },
      { id: 'formularios', number: 10, title: 'Formularios y gestión de datos' },
      { id: 'signals', number: 11, title: 'Signals y gestión del estado' },
      { id: 'despliegue', number: 12, title: 'Compilación, integración y despliegue' }
    ]
  },
  {
    title: '6. Conclusiones',
    lessons: [
      { id: 'conclusiones', number: 13, title: 'Objetivos conseguidos y próximos pasos' }
    ]
  }
];

export const LESSONS = COURSE_BLOCKS.flatMap(block =>
  block.lessons.map(lesson => ({
    ...lesson,
    block: block.title
  }))
);