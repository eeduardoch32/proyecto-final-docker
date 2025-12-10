import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TableModule } from 'primeng/table';
import { MultiSelectModule } from 'primeng/multiselect';
import { DropdownModule } from 'primeng/dropdown';
import { SliderModule } from 'primeng/slider';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { DynamicDialogModule } from 'primeng/dynamicdialog';
import { ModalModule } from 'ngx-bootstrap/modal';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import {GestionAudiosRoutingModule} from "./gestion-audios-routing.module";
import {ButtonModule} from "primeng/button";
import {ConfirmDialogModule} from "primeng/confirmdialog";
import {DialogModule} from "primeng/dialog";
import {ToastModule} from "primeng/toast";
import {ProgressSpinnerModule} from "primeng/progressspinner";
import {AudioListComponent} from "./components/audio-list/audio-list.component";
import {UploadManualComponent} from "./components/upload-manual/upload-manual.component";
import {FileUploadModule} from "primeng/fileupload";
import {CardModule} from "primeng/card";
import {CalendarModule} from "primeng/calendar";


@NgModule({
  declarations: [
    AudioListComponent,
    UploadManualComponent
  ],

  imports: [
    CommonModule,
    GestionAudiosRoutingModule,
    ReactiveFormsModule,
    BsDropdownModule,
    ModalModule.forRoot(),
    DynamicDialogModule,
    TableModule,
    MultiSelectModule,
    DropdownModule,
    SliderModule,
    ButtonModule,
    FormsModule,
    ConfirmDialogModule,
    DialogModule,
    ToastModule,
    ProgressSpinnerModule,
    FileUploadModule,
    CardModule,
    CalendarModule
  ]
})
export class GestionAudiosModule { }
