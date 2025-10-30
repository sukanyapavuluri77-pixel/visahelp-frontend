import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  template: `
    <header class="header">
      <h1>VisaHelp</h1>
    </header>
  `,
  styles: [`.header{ background:#1976d2;color:white;padding:12px 16px;border-radius:6px} h1{ margin:0; font-size:20px;}`]
})
export class HeaderComponent {}
