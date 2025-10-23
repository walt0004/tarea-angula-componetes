import { Routes } from '@angular/router';
import { App } from './app';
import { PersonaComponent } from './persona-component/persona-component';
import { AgendaComponent } from './agenda-component/agenda-component';
import { EstudianteComponent } from './estudiante-component/estudiante-component';
import { NotasComponent } from './notas-component/notas-component';

export const routes: Routes = [
    { path: '', component: App},
    { path: 'ver-persona', component: PersonaComponent },
    { path: 'ver-agenda', component: AgendaComponent },
    { path: 'ver-estudiante', component: EstudianteComponent },
    { path: 'ver-notas', component: NotasComponent }
];