import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BodyComponent } from '../body/body.component'


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, BodyComponent],
  template: `
    <section>
      <input class="" placeholder="filter by city">
      <button> Search </button>
    </section>
    <section>
       <app-body></app-body>
    </section>

  `,
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  
}
