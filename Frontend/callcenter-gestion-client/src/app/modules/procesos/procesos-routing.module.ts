import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

const routes: Routes = [



  {
    path: 'gestion-audios',
    loadChildren: () =>
      import('./gestion-audios/gestion-audios.module').then(m => m.GestionAudiosModule),
  }


];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProcesosRoutingModule { }
