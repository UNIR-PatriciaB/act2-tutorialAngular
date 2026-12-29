import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-message-child',
  imports: [],
  templateUrl: './message-child.html',
  styleUrl: './message-child.css'
})
export class MessageChild {

  message = input<string>('');

  response = output<string>();

  sendResponse(): void {
    this.response.emit('Mensaje recibido correctamente.');
  }

}