import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

const routes: Routes = [

  {
    path: 'procesos',
    loadChildren: () => import('./procesos/procesos.module').then(m => m.ProcesosModule)
  },
  {
    path: 'mantenimiento',
    loadChildren: () =>
      import('./mantenimientos/mantenimientos.module').then(m => m.MantenimientosModule),

  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ModulesRoutingModule { }
