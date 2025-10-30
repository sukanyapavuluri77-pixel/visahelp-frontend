import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <app-header></app-header>
    <div class="container">
      <app-chat-window></app-chat-window>
    </div>
  `,
  styles: [`.container { padding: 16px; max-width: 900px; margin: auto; }`]
})
export class AppComponent { }
