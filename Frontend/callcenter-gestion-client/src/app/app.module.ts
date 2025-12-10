import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PanelMenuModule } from 'primeng/panelmenu';
import { PanelModule } from 'primeng/panel';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MenubarModule } from 'primeng/menubar';


// PrimeNG modules
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { HttpClientModule } from '@angular/common/http';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { LoginComponent } from './core/layouts/login/login.component';
import {MatSidenavModule} from "@angular/material/sidenav";
import {MatListModule} from "@angular/material/list";
import {AdminComponent} from "./core/layouts/admin/admin.component";
import {ModulesModule} from "./modules/modules.module";
import {DropdownModule} from "primeng/dropdown";

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    AdminComponent
  ],
  imports: [
    BrowserModule,
    ModulesModule,
    FormsModule,
    AppRoutingModule,
    ReactiveFormsModule,
    PanelMenuModule,
    PanelModule,
    BrowserAnimationsModule, // <--- esto es necesario
    MenubarModule,
    ButtonModule,
    TableModule,
    DialogModule,
    InputTextModule,
    HttpClientModule,  //<- Aquí
    ConfirmDialogModule,
    ToastModule,
    MatSidenavModule,
    MatListModule,
    DropdownModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
