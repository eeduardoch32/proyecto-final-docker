import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

const routes: Routes = [

  {
    path: 'usuarios',
    loadChildren: () =>
      import('./usuarios/usuarios.module').then(m => m.UsuariosModule),
  },

  {
    path: 'entidades',
    loadChildren: () =>
      import('./entidades/entidades.module').then(m => m.EntidadesModule),
  },

  {
    path: 'campanias',
    loadChildren: () =>
      import('./campanias/campanias.module').then(m => m.CampaniasModule),
  },

  {
    path: 'campanias-entidades',
    loadChildren: () =>
      import('./campanias-entidades/campanias-entidades.module').then(m => m.CampaniasEntidadesModule),
  },

  {
    path: 'agentes',
    loadChildren: () =>
      import('./agentes/agentes.module').then(m => m.AgentesModule),
  },


  {
    path: 'auditorias',
    loadChildren: () =>
      import('./auditorias/auditorias.module').then(m => m.AuditoriasModule),
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MantenimientosRoutingModule { }
