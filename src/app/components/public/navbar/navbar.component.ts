import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { selectIsAuthenticated, selectUserEmail } from '../../../store/auth/auth.selectors';
import { logout } from '../../../store/auth/auth.actions';
import { clearUserTasks } from '../../../store/tasks/tasks.actions';

/**
 * Composant de navigation
 * Affiche le logo, l'email utilisateur et le bouton de déconnexion
 */
@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  // Observables pour l'état d'authentification
  isAuthenticated$: Observable<boolean>;
  userEmail$: Observable<string | null>;

  constructor(
    private store: Store,
    private router: Router
  ) {
    this.isAuthenticated$ = this.store.select(selectIsAuthenticated);
    this.userEmail$ = this.store.select(selectUserEmail);
  }

  /**
   * Déconnexion de l'utilisateur
   * Efface les tâches et redirige vers la page de login
   */
  onLogout(): void {
    // D'abord récupérer l'email pour effacer ses tâches
    this.store.select(selectUserEmail).subscribe(email => {
      if (email) {
        this.store.dispatch(clearUserTasks({ userEmail: email }));
      }
    }).unsubscribe();
    
    // Puis dispatch logout
    this.store.dispatch(logout());
    this.router.navigate(['/login']);
  }
}
