import { createReducer, on } from '@ngrx/store';
import { Task } from '../../models/task';
import {
  addTask,
  updateTask,
  deleteTask,
  toggleTaskComplete,
  clearUserTasks,
} from './tasks.actions';

// Interface définissant l'état des tâches
export interface TasksState {
  tasks: Task[];  // Liste de toutes les tâches
}

// État initial : liste vide
export const initialState: TasksState = {
  tasks: [],
};

// Reducer pour gérer les actions sur les tâches
export const tasksReducer = createReducer(
  initialState,

  // Ajouter une tâche à la liste
  on(addTask, (state, { task }) => ({
    ...state,
    tasks: [...state.tasks, task],
  })),

  // Mettre à jour une tâche existante (recherche par id)
  on(updateTask, (state, { task }) => ({
    ...state,
    tasks: state.tasks.map((t) => (t.id === task.id ? task : t)),
  })),

  // Supprimer une tâche par son id
  on(deleteTask, (state, { taskId }) => ({
    ...state,
    tasks: state.tasks.filter((t) => t.id !== taskId),
  })),

  // Basculer le statut completed d'une tâche
  on(toggleTaskComplete, (state, { taskId }) => ({
    ...state,
    tasks: state.tasks.map((t) =>
      t.id === taskId ? { ...t, completed: !t.completed } : t
    ),
  })),

  // Supprimer toutes les tâches d'un utilisateur spécifique
  on(clearUserTasks, (state, { userEmail }) => ({
    ...state,
    tasks: state.tasks.filter((t) => t.userEmail !== userEmail),
  }))
);
