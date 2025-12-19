import { createReducer, on } from '@ngrx/store';
import { login, logout } from './auth.actions';

// Interface définissant l'état d'authentification
export interface AuthState {
  email: string | null;       // Email de l'utilisateur connecté
  isAuthenticated: boolean;   // Statut de connexion
}

// État initial : pas d'utilisateur connecté
export const initialState: AuthState = {
  email: null,
  isAuthenticated: false,
};

// Reducer pour gérer les actions d'authentification
export const authReducer = createReducer(
  initialState,
  
  // Action login : stocke l'email et met isAuthenticated à true
  on(login, (state, { email }) => ({
    ...state,
    email,
    isAuthenticated: true,
  })),
  
  // Action logout : remet l'état initial
  on(logout, () => initialState)
);
