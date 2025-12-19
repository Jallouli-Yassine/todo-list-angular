import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { Task } from '../../../../models/task';
import { addTask, updateTask } from '../../../../store/tasks/tasks.actions';
import { selectTaskById } from '../../../../store/tasks/tasks.selectors';
import { selectUserEmail } from '../../../../store/auth/auth.selectors';

/**
 * Composant formulaire pour ajouter/modifier une tâche
 * Utilise les formulaires réactifs Angular avec validations
 */
@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent implements OnInit, OnDestroy {
  // Formulaire réactif
  taskForm!: FormGroup;
  
  // Mode édition ou ajout
  isEditMode = false;
  taskId: number | null = null;
  
  // Email de l'utilisateur connecté
  userEmail = '';
  
  // Options de priorité
  priorities = [
    { value: 1, label: '1 - Très basse' },
    { value: 2, label: '2 - Basse' },
    { value: 3, label: '3 - Moyenne' },
    { value: 4, label: '4 - Haute' },
    { value: 5, label: '5 - Urgente' }
  ];
  
  private subscriptions: Subscription[] = [];

  constructor(
    private fb: FormBuilder,
    private store: Store,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Initialiser le formulaire
    this.initForm();
    
    // Récupérer l'email de l'utilisateur connecté
    const emailSub = this.store.select(selectUserEmail).subscribe(email => {
      if (email) {
        this.userEmail = email;
      }
    });
    this.subscriptions.push(emailSub);
    
    // Vérifier si on est en mode édition (présence d'un ID dans l'URL)
    const routeSub = this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.taskId = +params['id'];
        this.loadTaskData();
      }
    });
    this.subscriptions.push(routeSub);
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  /**
   * Initialise le formulaire avec les validations
   */
  private initForm(): void {
    // Date minimum = aujourd'hui
    const today = new Date().toISOString().split('T')[0];
    
    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]],
      priority: [3, [Validators.required, Validators.min(1), Validators.max(5)]],
      dueDate: [today, Validators.required]
    });
  }

  /**
   * Charge les données de la tâche en mode édition
   */
  private loadTaskData(): void {
    if (this.taskId) {
      const taskSub = this.store.select(selectTaskById(this.taskId)).subscribe(task => {
        if (task) {
          this.taskForm.patchValue({
            title: task.title,
            description: task.description,
            priority: task.priority,
            dueDate: task.dueDate
          });
        }
      });
      this.subscriptions.push(taskSub);
    }
  }

  /**
   * Soumission du formulaire
   */
  onSubmit(): void {
    if (this.taskForm.valid) {
      const formValue = this.taskForm.value;
      
      if (this.isEditMode && this.taskId) {
        // Mode édition : mettre à jour la tâche existante
        const updatedTask: Task = {
          id: this.taskId,
          title: formValue.title,
          description: formValue.description,
          priority: formValue.priority,
          dueDate: formValue.dueDate,
          completed: false, // On garde le statut actuel (à améliorer)
          userEmail: this.userEmail
        };
        
        // Récupérer le statut actuel de la tâche
        this.store.select(selectTaskById(this.taskId)).subscribe(task => {
          if (task) {
            updatedTask.completed = task.completed;
          }
        }).unsubscribe();
        
        this.store.dispatch(updateTask({ task: updatedTask }));
      } else {
        // Mode ajout : créer une nouvelle tâche
        const newTask: Task = {
          id: Date.now(), // Génération simple d'ID unique
          title: formValue.title,
          description: formValue.description,
          priority: formValue.priority,
          dueDate: formValue.dueDate,
          completed: false,
          userEmail: this.userEmail
        };
        this.store.dispatch(addTask({ task: newTask }));
      }
      
      // Rediriger vers la liste
      this.router.navigate(['/private-modules/tasksList']);
    } else {
      // Marquer tous les champs comme touchés pour afficher les erreurs
      Object.keys(this.taskForm.controls).forEach(key => {
        this.taskForm.get(key)?.markAsTouched();
      });
    }
  }

  /**
   * Annuler et retourner à la liste
   */
  onCancel(): void {
    this.router.navigate(['/private-modules/tasksList']);
  }

  // Getter pour accéder aux contrôles du formulaire
  get f() {
    return this.taskForm.controls;
  }
}
