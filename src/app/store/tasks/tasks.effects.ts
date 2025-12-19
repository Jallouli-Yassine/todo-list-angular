import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { tap, withLatestFrom } from 'rxjs/operators';
import { Store } from '@ngrx/store';
import { logout } from '../auth/auth.actions';
import { clearUserTasks } from './tasks.actions';
import { selectUserEmail } from '../auth/auth.selectors';

/**
 * Effects pour les tâches
 * Les effects sont utilisés pour gérer les side effects (effets de bord)
 * comme les appels API, localStorage, etc.
 */
@Injectable()
export class TasksEffects {
  
  /**
   * Effect qui écoute l'action logout
   * Quand l'utilisateur se déconnecte, on efface ses tâches
   */
  clearTasksOnLogout$ = createEffect(() =>
    this.actions$.pipe(
      ofType(logout),
      withLatestFrom(this.store.select(selectUserEmail)),
      tap(([_, email]) => {
        if (email) {
          this.store.dispatch(clearUserTasks({ userEmail: email }));
        }
      })
    ),
    { dispatch: false }
  );

  constructor(
    private actions$: Actions,
    private store: Store
  ) {}
}
