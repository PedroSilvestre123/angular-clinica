import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule], // Importante: Traz a funcionalidade de rotas para cá
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Aqui fica a lógica global da aplicação, se houver.
}