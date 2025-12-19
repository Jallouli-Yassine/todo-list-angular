import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TasksState } from './tasks.reducer';

// Sélecteur de base pour accéder au state tasks
export const selectTasksState = createFeatureSelector<TasksState>('tasks');

// Sélecteur pour obtenir toutes les tâches
export const selectAllTasks = createSelector(
  selectTasksState,
  (state: TasksState) => state.tasks
);

// Sélecteur pour obtenir les tâches d'un utilisateur spécifique (par email)
export const selectTasksByUser = (userEmail: string) =>
  createSelector(selectAllTasks, (tasks) =>
    tasks.filter((task) => task.userEmail === userEmail)
  );

// Sélecteur pour obtenir les tâches complétées d'un utilisateur
export const selectCompletedTasksByUser = (userEmail: string) =>
  createSelector(selectTasksByUser(userEmail), (tasks) =>
    tasks.filter((task) => task.completed)
  );

// Sélecteur pour obtenir les tâches en cours d'un utilisateur
export const selectPendingTasksByUser = (userEmail: string) =>
  createSelector(selectTasksByUser(userEmail), (tasks) =>
    tasks.filter((task) => !task.completed)
  );

// Sélecteur pour obtenir une tâche par son ID
export const selectTaskById = (taskId: number) =>
  createSelector(selectAllTasks, (tasks) =>
    tasks.find((task) => task.id === taskId)
  );
