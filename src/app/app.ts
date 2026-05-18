import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import { MatDividerModule} from '@angular/material/divider';
import { PaisComponent } from './components/pais-component/pais-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, MatButtonModule, MatIconModule, MatDividerModule, PaisComponent],
  //templateUrl: './app.html',
  template:`<app-pais-component/>`,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('motos');
}
