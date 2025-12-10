import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {AudioListComponent} from "./components/audio-list/audio-list.component";



const routes: Routes = [


  {
    path: '',
    component: AudioListComponent,
    data: {title: 'Audios'}
  }


];



@NgModule({
  imports: [RouterModule.forChild(routes)],
  declarations: [

  ],
  exports: [RouterModule]
})
export class GestionAudiosRoutingModule { }
