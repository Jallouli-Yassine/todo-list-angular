import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { login } from '../../store/auth/auth.actions';
import { selectIsAuthenticated } from '../../store/auth/auth.selectors';

/**
 * Composant d'authentification
 * Gère la connexion simple avec email (mock)
 */
@Component({
  selector: 'app-auth-component',
  templateUrl: './auth-component.component.html',
  styleUrls: ['./auth-component.component.css']
})
export class AuthComponentComponent implements OnInit {
  // Formulaire réactif pour la connexion
  loginForm!: FormGroup;
  
  // Observable pour vérifier si l'utilisateur est connecté
  isAuthenticated$!: Observable<boolean>;

  constructor(
    private fb: FormBuilder,
    private store: Store,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Initialisation du formulaire avec validation email
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });

    // Souscrire au statut d'authentification
    this.isAuthenticated$ = this.store.select(selectIsAuthenticated);
    
    // Si déjà connecté, rediriger vers les tâches
    this.isAuthenticated$.subscribe(isAuth => {
      if (isAuth) {
        this.router.navigate(['/private-modules/tasksList']);
      }
    });
  }

  /**
   * Méthode appelée lors de la soumission du formulaire
   * Dispatch l'action login avec l'email
   */
  onLogin(): void {
    if (this.loginForm.valid) {
      const email = this.loginForm.get('email')?.value;
      this.store.dispatch(login({ email }));
    }
  }

  // Getter pour accéder facilement aux contrôles du formulaire
  get f() {
    return this.loginForm.controls;
  }
}
