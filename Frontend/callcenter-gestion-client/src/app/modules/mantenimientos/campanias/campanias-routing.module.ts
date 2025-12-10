import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {CampaniasComponent} from "./components/campanias.component";


const routes: Routes = [
  {
    path: '',
    component: CampaniasComponent,
    data: {title: 'Campañas'},
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CampaniasRoutingModule { }
