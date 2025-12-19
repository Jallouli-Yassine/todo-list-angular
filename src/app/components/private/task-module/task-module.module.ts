import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import { TaskModuleRoutingModule } from './task-module-routing.module';
import { TaskListComponent } from './task-list/task-list.component';
import { TaskFormComponent } from './task-form/task-form.component';

/**
 * Module lazy-loaded pour la gestion des tâches
 * Contient les composants TaskList et TaskForm
 */
@NgModule({
  declarations: [
    TaskListComponent,
    TaskFormComponent
  ],
  imports: [
    CommonModule,
    TaskModuleRoutingModule,
    ReactiveFormsModule  // Pour les formulaires réactifs
  ]
})
export class TaskModuleModule { }
