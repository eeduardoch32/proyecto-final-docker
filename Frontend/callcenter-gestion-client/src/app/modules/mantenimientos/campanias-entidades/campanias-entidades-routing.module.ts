import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {CampaniasEntidadesComponent} from "./components/campanias-entidades.component";


const routes: Routes = [
  {
    path: '',
    component: CampaniasEntidadesComponent,
    data: {title: 'Campañas-Entidades'},
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CampaniasEntidadesRoutingModule { }
