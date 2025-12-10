import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import {LoginComponent} from "./core/layouts/login/login.component";
import {AdminComponent} from "./core/layouts/admin/admin.component";



const routes: Routes = [

  {
    path: 'admin',
    component: AdminComponent,
    children: [
      {
        path: '',
        loadChildren: () => import('./modules/modules.module').then(m => m.ModulesModule),
      }],
    canActivate: [AuthGuard]
  },

  {
    path: 'login',
    component: LoginComponent,
    data: {title: 'Callcenter - Login'}
  },
  {
    path: '',
    component: LoginComponent
  },



  ];




@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
