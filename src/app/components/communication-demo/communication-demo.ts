import { Component, signal } from '@angular/core';
import { MessageChild } from './message-child/message-child';

@Component({
  selector: 'app-communication-demo',
  imports: [MessageChild],
  templateUrl: './communication-demo.html',
  styleUrl: './communication-demo.css'
})
export class CommunicationDemo {

  message = signal('Hola desde el padre');

  response = signal('');

  updateMessage(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.message.set(input.value);
  }

  receiveResponse(value: string): void {
    this.response.set(value);
  }

  clearResponse(): void {
    this.response.set('');
  }

}