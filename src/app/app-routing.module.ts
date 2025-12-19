import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Page404Component } from './components/public/page404/page404.component';
import { AuthComponentComponent } from './auth/auth-component/auth-component.component';
import { AuthGuard } from './guards/auth.guard';

/**
 * Configuration des routes principales:
 * - / → Redirection vers login
 * - /login → Page de connexion
 * - /private-modules → Module des tâches (protégé par AuthGuard)
 * - /** → Page 404
 */
const routes: Routes = [
  { 
    path: '', 
    redirectTo: 'login', 
    pathMatch: 'full' 
  },
  {
    path: 'login',
    component: AuthComponentComponent
  },
  {
    path: 'private-modules',
    loadChildren: () =>
      import(
        './components/private/task-module/task-module.module'
      ).then((m) => m.TaskModuleModule),
    canActivate: [AuthGuard]  // Protection des routes privées
  },
  {
    path: '**',
    component: Page404Component,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
