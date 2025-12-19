import { createAction, props } from '@ngrx/store';
import { Task } from '../../models/task';

// === ACTIONS CRUD POUR LES TÂCHES ===

// Ajouter une nouvelle tâche
export const addTask = createAction(
  '[Tasks] Add Task',
  props<{ task: Task }>()
);

// Mettre à jour une tâche existante
export const updateTask = createAction(
  '[Tasks] Update Task',
  props<{ task: Task }>()
);

// Supprimer une tâche
export const deleteTask = createAction(
  '[Tasks] Delete Task',
  props<{ taskId: number }>()
);

// Basculer l'état completed d'une tâche
export const toggleTaskComplete = createAction(
  '[Tasks] Toggle Task Complete',
  props<{ taskId: number }>()
);

// Effacer toutes les tâches d'un utilisateur (lors de la déconnexion)
export const clearUserTasks = createAction(
  '[Tasks] Clear User Tasks',
  props<{ userEmail: string }>()
);

// Charger les tâches (pour initialisation)
export const loadTasks = createAction('[Tasks] Load Tasks');
