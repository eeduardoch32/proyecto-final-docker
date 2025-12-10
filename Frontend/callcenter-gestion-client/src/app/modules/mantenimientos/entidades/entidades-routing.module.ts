import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {EntidadesComponent} from "./components/entidades.component";


const routes: Routes = [
  {
    path: '',
    component: EntidadesComponent,
    data: {title: 'Entidades'},
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EntidadesRoutingModule { }
