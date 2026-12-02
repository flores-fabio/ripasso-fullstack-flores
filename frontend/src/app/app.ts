import { Component, signal } from '@angular/core';
import { ListaBrani } from './pages/lista-brani/lista-brani';

@Component({
  imports: [ListaBrani],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend');
}
