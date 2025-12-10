import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {AgentesComponent} from "./components/agentes.component";


const routes: Routes = [
  {
    path: '',
    component: AgentesComponent,
    data: {title: 'Agentes'},
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AgentesRoutingModule { }
