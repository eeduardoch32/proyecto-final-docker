
import { TableModule } from 'primeng/table';
import { MultiSelectModule } from 'primeng/multiselect';
import { DropdownModule } from 'primeng/dropdown';
import { SliderModule } from 'primeng/slider';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { DynamicDialogModule } from 'primeng/dynamicdialog';
import { ModalModule } from 'ngx-bootstrap/modal';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import {AuditoriasComponent} from "./components/auditorias.component";
import {AuditoriasRoutingModule} from "./auditorias-routing.module";
import {CommonModule} from "@angular/common";
import {NgModule} from "@angular/core";
import {ConfirmDialogModule} from "primeng/confirmdialog";
import {DialogModule} from "primeng/dialog";
import {InputTextModule} from "primeng/inputtext";


@NgModule({
  declarations: [
    AuditoriasComponent
  ],

  imports: [
    CommonModule,
    AuditoriasRoutingModule,
    ReactiveFormsModule,
    BsDropdownModule,
    ModalModule.forRoot(),
    DynamicDialogModule,
    TableModule,
    MultiSelectModule,
    DropdownModule,
    SliderModule,
    ConfirmDialogModule,
    DialogModule,
    InputTextModule,
    FormsModule, // <-- necesario para usar [(ngModel)]
  ]
})
export class AuditoriasModule { }
