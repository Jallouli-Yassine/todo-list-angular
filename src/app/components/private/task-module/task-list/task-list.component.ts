import { Component, OnInit, OnDestroy } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable, Subscription, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';
import { Task } from '../../../../models/task';
import { selectTasksByUser } from '../../../../store/tasks/tasks.selectors';
import { selectUserEmail } from '../../../../store/auth/auth.selectors';
import { deleteTask, toggleTaskComplete } from '../../../../store/tasks/tasks.actions';
import { Router } from '@angular/router';

/**
 * Composant pour afficher la liste des tâches
 * Affiche les tâches de l'utilisateur connecté avec distinction visuelle
 */
@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit, OnDestroy {
  // Tâches de l'utilisateur
  tasks$!: Observable<Task[]>;
  
  // Email de l'utilisateur connecté
  userEmail: string = '';
  
  // Mode filtre: 'all' | 'pending' | 'completed'
  filterMode: 'all' | 'pending' | 'completed' = 'all';
  
  private subscription!: Subscription;

  constructor(
    private store: Store,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Récupérer l'email de l'utilisateur connecté
    this.subscription = this.store.select(selectUserEmail).subscribe(email => {
      if (email) {
        this.userEmail = email;
        this.loadTasks();
      }
    });
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  /**
   * Charge les tâches de l'utilisateur depuis le store
   */
  loadTasks(): void {
    this.tasks$ = this.store.select(selectTasksByUser(this.userEmail));
  }

  /**
   * Retourne les tâches filtrées selon le mode sélectionné
   */
  getFilteredTasks(): Observable<Task[]> {
    return this.tasks$.pipe(
      map(tasks => {
        switch (this.filterMode) {
          case 'pending':
            return tasks.filter(t => !t.completed);
          case 'completed':
            return tasks.filter(t => t.completed);
          default:
            return tasks;
        }
      })
    );
  }

  /**
   * Bascule l'état completed d'une tâche
   */
  onToggleComplete(taskId: number): void {
    this.store.dispatch(toggleTaskComplete({ taskId }));
  }

  /**
   * Supprime une tâche après confirmation
   */
  onDeleteTask(taskId: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
      this.store.dispatch(deleteTask({ taskId }));
    }
  }

  /**
   * Redirige vers le formulaire d'édition
   */
  onEditTask(taskId: number): void {
    this.router.navigate(['/private-modules/editTask', taskId]);
  }

  /**
   * Redirige vers le formulaire d'ajout
   */
  onAddTask(): void {
    this.router.navigate(['/private-modules/addTask']);
  }

  /**
   * Retourne la classe CSS selon la priorité
   */
  getPriorityClass(priority: number): string {
    if (priority >= 4) return 'priority-high';
    if (priority >= 2) return 'priority-medium';
    return 'priority-low';
  }

  /**
   * Retourne le libellé de la priorité
   */
  getPriorityLabel(priority: number): string {
    const labels: { [key: number]: string } = {
      1: 'Très basse',
      2: 'Basse',
      3: 'Moyenne',
      4: 'Haute',
      5: 'Urgente'
    };
    return labels[priority] || 'Inconnue';
  }

  /**
   * Vérifie si une tâche est en retard
   */
  isOverdue(dueDate: string): boolean {
    return new Date(dueDate) < new Date() && new Date(dueDate).toDateString() !== new Date().toDateString();
  }
}
