import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-notas',
  imports: [FormsModule],
  templateUrl: './notas-component.html',
  styleUrl: './notas-component.css'
})
export class NotasComponent {
  nota1 = signal('');
  nota2 = signal('');
  nota3 = signal('');
  promedio = signal(0);

  calcularPromedio() {
    const n1 = parseFloat(this.nota1()) || 0;
    const n2 = parseFloat(this.nota2()) || 0;
    const n3 = parseFloat(this.nota3()) || 0;
    
    const prom = (n1 + n2 + n3) / 3;
    this.promedio.set(Math.round(prom));
    
    console.log('Promedio calculado:', this.promedio());
  }
}