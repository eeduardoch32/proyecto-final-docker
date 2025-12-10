import { Component, OnInit } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import {Entidad} from "../models/entidad.model";
import {EntidadService} from "../services/entidad.service";
import {StorageService} from "../../../../core/services/storage/storage.service";


@Component({
  selector: 'app-cliente',
  templateUrl: './entidades.component.html',
  styleUrls: ['./entidades.component.scss'],
  providers: [ConfirmationService, MessageService]
})
export class EntidadesComponent implements OnInit {
  entidades: Entidad[] = [];
  entidadDialog: boolean = false;
  entidad: Entidad = this.getEmptyEntidad();
  submitted: boolean = false;
  isEdit: boolean = false;

  estados = [
    { label: 'Activo', value: true },
    { label: 'Inactivo', value: false }
  ];

  constructor(private entidadService: EntidadService,
              private confirmationService: ConfirmationService,
              private storageService: StorageService) {}

  ngOnInit() {
    this.loadEntidades();
  }

  loadEntidades() {
    this.entidadService.getAll().subscribe(data => this.entidades = data);
  }

  openNew() {
    this.entidad = this.getEmptyEntidad();
    this.submitted = false;
    this.entidadDialog = true;
    this.isEdit = false;
  }

  editEntidad(entidad: Entidad) {
    this.entidad = { ...entidad };
    this.entidadDialog = true;
    this.isEdit = true;

    console.log(this.entidad);
    console.log(entidad);
  }



  saveEntidad() {
    this.submitted = true;

    if (this.isEdit && this.entidad.id_entidad) {
      this.entidad.usu_ult_modificacion=this.storageService.getCurrentUsr()?.username;

      if(this.entidad.id_tipo_documento === 1){
         this.entidad.razon_social='';

      }else if(this.entidad.id_tipo_documento === 2){
        this.entidad.nombres='';
        this.entidad.apellidos='';
      }

      this.entidadService.update(this.entidad.id_entidad, this.entidad).subscribe(() => {
        this.loadEntidades();
        this.entidadDialog = false;
      });
    } else {
      this.entidad.usu_creacion=this.storageService.getCurrentUsr()?.username;

      this.entidadService.create(this.entidad).subscribe(() => {
        this.loadEntidades();
        this.entidadDialog = false;
      });
    }
  }

  getEmptyEntidad(): Entidad {
    return {
      id_tipo_documento: 0,
      num_tipo_documento: '',
      nombres: '',
      apellidos: '',
      razon_social: '',
      activo: true,
      fec_creacion: new Date(),
      usu_creacion: '',
      ind_eliminacion: false,
      nom_tipo_documento:''
    };
  }

  tiposDocumento = [
    { label: 'DNI', value: 1 },
    { label: 'RUC', value: 2 }
  ];


  deleteEntidadConfirm(entidad: any) {
    this.confirmationService.confirm({
      message: `¿Estás seguro de que deseas eliminar a "${entidad.nombres}"?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí',
      rejectLabel: 'No',
      accept: () => {
        this.entidad.usu_eliminacion=this.storageService.getCurrentUsr()?.username;
        this.entidadService.darBaja(entidad.id_entidad,this.entidad).subscribe(() => {
          this.loadEntidades();// recargar lista
        });

      }
    });
  }

  //Determina si el tipo seleccionado es RUC
  esRUC(): boolean {
    return this.entidad.id_tipo_documento === 2;
  }

  //Determina si el tipo seleccionado es DNI
  esDNI(): boolean {
    return this.entidad.id_tipo_documento === 1;
  }
}
