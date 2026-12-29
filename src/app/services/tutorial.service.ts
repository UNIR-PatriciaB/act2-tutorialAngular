import { Injectable } from '@angular/core';
import { LESSONS } from '../data/course';
import { INTRODUCCION } from '../data/lessons/introduccion';
import { LessonContent } from '../models/lesson-content';
import { INSTALACION } from '../data/lessons/instalacion';
import { HOLA_MUNDO } from '../data/lessons/hola-mundo';
import { ESTRUCTURA } from '../data/lessons/estructura';
import { COMPONENTES } from '../data/lessons/componentes';
import { BINDING } from '../data/lessons/binding';
import { COMMUNICATION } from '../data/lessons/communication';
import { SERVICIOS } from '../data/lessons/servicios';
import { ROUTING } from '../data/lessons/routing';
import { FORMULARIOS } from '../data/lessons/formularios';
import { SIGNALS } from '../data/lessons/signals';
import { DESPLIEGUE } from '../data/lessons/despliegue';
import { CONCLUSIONES } from '../data/lessons/conclusiones';



@Injectable({
  providedIn: 'root'
})
export class TutorialService {
  private readonly contents: Partial<Record<string, LessonContent>> = {
    introduccion: INTRODUCCION,
    instalacion: INSTALACION,
    'hola-mundo': HOLA_MUNDO,
    estructura: ESTRUCTURA,
    componentes: COMPONENTES,
    binding: BINDING,
    comunicacion: COMMUNICATION,
    servicios: SERVICIOS,
    routing: ROUTING,
    formularios: FORMULARIOS,
    signals: SIGNALS,
    despliegue: DESPLIEGUE,
    conclusiones: CONCLUSIONES
  };

  getLesson(id: string) {
    return LESSONS.find(lesson => lesson.id === id);
  }

  getContent(id: string) {
    return this.contents[id];
  }

  getAdjacentLesson(id: string, offset: -1 | 1) {
    const index = LESSONS.findIndex(lesson => lesson.id === id);

    if (index === -1) {
      return undefined;
    }

    return LESSONS[index + offset];
  }
}