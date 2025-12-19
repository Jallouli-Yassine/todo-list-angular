import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AuthState } from './auth.reducer';

// Sélecteur de base pour accéder au state auth
export const selectAuthState = createFeatureSelector<AuthState>('auth');

// Sélecteur pour obtenir l'email de l'utilisateur connecté
export const selectUserEmail = createSelector(
  selectAuthState,
  (state: AuthState) => state.email
);

// Sélecteur pour vérifier si l'utilisateur est authentifié
export const selectIsAuthenticated = createSelector(
  selectAuthState,
  (state: AuthState) => state.isAuthenticated
);
