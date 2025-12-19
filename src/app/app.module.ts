import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AuthComponentComponent } from './auth/auth-component/auth-component.component';
import { NavbarComponent } from './components/public/navbar/navbar.component';
import { FooterComponent } from './components/public/footer/footer.component';
import { HttpClientModule} from "@angular/common/http";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { Page404Component } from './components/public/page404/page404.component';

// NgRx imports
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';

// Reducers et Effects
import { authReducer } from './store/auth/auth.reducer';
import { tasksReducer } from './store/tasks/tasks.reducer';
import { TasksEffects } from './store/tasks/tasks.effects';

/**
 * Module principal de l'application
 * Configure NgRx Store avec les reducers auth et tasks
 */
@NgModule({
  declarations: [
    AppComponent,
    AuthComponentComponent,
    NavbarComponent,
    FooterComponent,
    Page404Component
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    // Configuration NgRx Store avec les feature states
    StoreModule.forRoot({
      auth: authReducer,    // State d'authentification
      tasks: tasksReducer   // State des tâches
    }),
    // Configuration des Effects
    EffectsModule.forRoot([TasksEffects])
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
