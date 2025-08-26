import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './views/home/home.component';
import { VagasComponent } from './views/vagas/vagas.component';
import { CurriculosComponent } from './views/curriculos/curriculos.component';
import { PainelVagasComponent } from './views/painel-vagas/painel-vagas.component';
import { PainelCurriculosComponent } from './views/painel-curriculos/painel-curriculos.component';
import { AdminLoginComponent } from './views/admin-login/admin-login.component';
import { UserLoginComponent } from './views/user-login/user-login.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'vagas', component: VagasComponent },
  { path: 'curriculos', component: CurriculosComponent },
  { path: 'painel-vagas', component: PainelVagasComponent },
  { path: 'login-admin', component: AdminLoginComponent },
  { path: 'login-usuario', component: UserLoginComponent },
  {
    path: 'painel-curriculos',
    component: PainelCurriculosComponent,
    canActivate: [() => {
      return localStorage.getItem('isAdmin') === 'true';
    }]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
