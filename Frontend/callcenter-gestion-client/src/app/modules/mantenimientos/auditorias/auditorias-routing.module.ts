import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {AuditoriasComponent} from "./components/auditorias.component";


const routes: Routes = [
  {
    path: '',
    component: AuditoriasComponent,
    data: {title: 'Auditorias'},
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuditoriasRoutingModule { }
