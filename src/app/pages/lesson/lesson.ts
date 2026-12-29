import { Component, computed, input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TutorialService } from '../../services/tutorial.service';
import { BindingDemo } from '../../demos/binding-demo/binding-demo';
import { CommunicationDemo } from '../../components/communication-demo/communication-demo';
import { FormsDemo } from '../../demos/forms-demo/forms-demo';
import { SignalsDemo } from '../../demos/signals-demo/signals-demo';

@Component({
  selector: 'app-lesson',
  imports: [RouterLink, BindingDemo, CommunicationDemo, FormsDemo, SignalsDemo],
  templateUrl: './lesson.html',
  styleUrl: './lesson.css'
})
export class Lesson {
  private readonly tutorial = inject(TutorialService);

  readonly id = input.required<string>();

  protected readonly lesson = computed(() =>
    this.tutorial.getLesson(this.id())
  );

  protected readonly content = computed(() =>
    this.tutorial.getContent(this.id())
  );

  protected readonly previous = computed(() =>
    this.tutorial.getAdjacentLesson(this.id(), -1)
  );

  protected readonly next = computed(() =>
    this.tutorial.getAdjacentLesson(this.id(), 1)
  );
}