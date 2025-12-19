import { createAction, props } from '@ngrx/store';

// Actions pour l'authentification
export const login = createAction(
  '[Auth] Login',
  props<{ email: string }>()
);

export const logout = createAction('[Auth] Logout');
