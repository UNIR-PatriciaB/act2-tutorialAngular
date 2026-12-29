import { LessonContent } from '../../models/lesson-content';

export const FORMULARIOS: LessonContent = {
  introduction:
    'Los formularios permiten recoger información introducida por el ' +
    'usuario, validar los datos y gestionarlos desde los componentes ' +
    'de una aplicación Angular.',

  objectives: [
    'Conocer los principales mecanismos de gestión de formularios.',
    'Crear formularios reactivos y validar sus campos.',
    'Procesar los datos introducidos por el usuario.'
  ],

  sections: [
    {
      heading: 'Formularios en Angular',
      paragraphs: [
        'Angular permite gestionar formularios mediante diferentes enfoques. ' +
        'En este tutorial estudiaremos los formularios basados en plantillas ' +
        'y los formularios reactivos.'
      ],
      bullets: [
        'Template-driven forms: utilizan directivas como ngModel.',
        'Reactive forms: definen los controles y validaciones desde TypeScript.'
      ],
      note:
        'En la lección de data binding ya utilizamos ngModel. ' +
        'Ahora trabajaremos con formularios reactivos.'
    },
    {
      heading: 'Definición de un formulario reactivo',
      paragraphs: [
        'FormControl representa un campo individual y FormGroup permite ' +
        'agrupar varios campos dentro de un formulario.'
      ],
      code: {
        language: 'TypeScript',
        code: `import { FormGroup, FormControl, Validators }
  from '@angular/forms';

formulario = new FormGroup({
  tema: new FormControl('', {
    nonNullable: true,
    validators: [Validators.required]
  }),

  comentario: new FormControl('', {
    nonNullable: true,
    validators: [
      Validators.required,
      Validators.minLength(10)
    ]
  })
});`
      },
      note:
        'Debemos importar ReactiveFormsModule en el array imports ' +
        'del componente que contiene el formulario.'
    },
    {
      heading: 'Vinculación con la plantilla HTML',
      paragraphs: [
        'La directiva formGroup conecta el formulario con la plantilla. ' +
        'formControlName identifica cada uno de sus campos.'
      ],
      code: {
        language: 'HTML',
        code: `<form [formGroup]="formulario"
      (ngSubmit)="enviar()">

  <label for="tema">Tema</label>
  <input id="tema" formControlName="tema">

  <label for="comentario">Comentario</label>
  <textarea
    id="comentario"
    formControlName="comentario">
  </textarea>

  <button
    type="submit"
    [disabled]="formulario.invalid">
    Enviar valoración
  </button>

</form>`
      }
    },
    {
      heading: 'Validación de los datos',
      paragraphs: [
        'Angular permite comprobar el estado de los campos y evitar ' +
        'el procesamiento de formularios que contienen datos incorrectos.'
      ],
      bullets: [
        'Validators.required: exige que el campo tenga un valor.',
        'Validators.minLength(): establece una longitud mínima.',
        'valid e invalid: indican el estado de validación.',
        'touched: indica si el usuario ha interactuado con el campo y ha salido de él.'
      ]
    },
    {
      heading: 'Procesamiento del formulario',
      paragraphs: [
        'El evento ngSubmit permite ejecutar un método cuando se ' +
        'envía el formulario. Podemos recuperar sus datos mediante ' +
        'getRawValue().'
      ],
      code: {
        language: 'TypeScript',
        code: `resultado = signal('');

enviar(): void {
  if (this.formulario.invalid) {
    return;
  }

  const datos = this.formulario.getRawValue();

  this.resultado.set(
    datos.tema + ': ' + datos.comentario
  );
}`
      },
      note:
        'En nuestra demostración los datos se procesarán localmente. ' +
        'No se enviarán a un servidor ni se almacenarán de forma permanente.'
    }
  ],

  exercise: {
    question:
      '¿Cómo podemos impedir el procesamiento de un formulario ' +
      'cuando alguno de sus campos obligatorios está vacío?',

    answer:
      'Podemos utilizar Validators.required y comprobar la propiedad ' +
      'invalid del formulario antes de procesar sus datos.'
  },

  summary: [
    'FormGroup y FormControl permiten organizar formularios reactivos.',
    'Los validadores comprueban los datos introducidos por el usuario.',
    'ngSubmit permite gestionar el procesamiento del formulario.'
  ],

  references: [
    {
      title: 'Angular - Reactive forms',
      url: 'https://angular.dev/guide/forms/reactive-forms'
    },
    {
      title: 'Angular - Form validation',
      url: 'https://angular.dev/guide/forms/form-validation'
    }
  ]
};