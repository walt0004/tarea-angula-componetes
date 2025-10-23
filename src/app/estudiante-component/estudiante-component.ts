import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-estudiante',
  imports: [FormsModule],
  templateUrl: './estudiante-component.html',
  styleUrl: './estudiante-component.css'
})
export class EstudianteComponent {
  nombre = signal('');
  edad = signal('');
  ci = signal('');

  guardarEstudiante() {
    const estudiante = {
      nombre: this.nombre(),
      edad: this.edad(),
      ci: this.ci()
    };
    
    // Guardar en localStorage
    localStorage.setItem('estudiante', JSON.stringify(estudiante));
    alert('Datos guardados correctamente');
    console.log('Estudiante guardado:', estudiante);
  }
}