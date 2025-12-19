import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TaskListComponent } from './task-list/task-list.component';
import { TaskFormComponent } from './task-form/task-form.component';

/**
 * Routes du module de tâches:
 * - tasksList : Liste des tâches
 * - addTask : Formulaire d'ajout
 * - editTask/:id : Formulaire d'édition
 */
const routes: Routes = [
  {
    path: '',
    redirectTo: 'tasksList',
    pathMatch: 'full'
  },
  {
    path: 'tasksList',
    component: TaskListComponent,
  },
  {
    path: 'addTask',
    component: TaskFormComponent,
  },
  {
    path: 'editTask/:id',
    component: TaskFormComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TaskModuleRoutingModule { }
