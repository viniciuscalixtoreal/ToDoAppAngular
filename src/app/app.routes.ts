import { Routes } from '@angular/router';
import { Tarefas } from './pages/tarefas/tarefas';

export const routes: Routes = [
    {path: '', component: Tarefas},
    {path: 'Tarefas', component: Tarefas}
];
