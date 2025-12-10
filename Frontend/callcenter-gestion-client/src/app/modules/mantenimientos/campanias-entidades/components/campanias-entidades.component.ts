import { Component, OnInit } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import {CampaniaEntidadService} from "../services/campania-entidad.service";
import {CampaniaService} from "../../campanias/services/campania.service";
import {EntidadService} from "../../entidades/services/entidad.service";
import {StorageService} from "../../../../core/services/storage/storage.service";
import {CampaniaEntidad} from "../models/campania-entidad.model";


@Component({
  selector: 'app-campania-entidad',
  templateUrl: './campanias-entidades.component.html',
  styleUrls: ['./campanias-entidades.component.scss'],
  providers: [ConfirmationService, MessageService]
})
export class CampaniasEntidadesComponent implements OnInit {


  entidades: any[] = [];    // lista de entidades para dropdown
  campanias: any[] = [];    // lista de campañas para dropdown


  estados = [
    { label: 'Activo', value: true },
    { label: 'Inactivo', value: false }
  ];


  entidadesCampanias: CampaniaEntidad[] = [];
  entidadDialog: boolean = false;
  campaniaEntidad: CampaniaEntidad = this.getEmptyEntidad();
  submitted: boolean = false;
  isEdit: boolean = false;

  constructor(private campaniaEntidadService: CampaniaEntidadService,
              private confirmationService: ConfirmationService,
              private entidadService: EntidadService,
              private campaniaService: CampaniaService,
              private storageService: StorageService
  ) {}

  ngOnInit() {
    this.loadEntidadesCampanias();
    this.loadEntidades();
    this.loadCampanias();
  }

  loadEntidadesCampanias() {

    this.campaniaEntidadService.getAll().subscribe(
      {next: (data) => {
        this.entidadesCampanias = data.map((ent: CampaniaEntidad) => {
          // Construir un label visible para el combo
          let label = ent.razon_social;
          if (!label || label.trim() === '') {
            // Si no tiene razón social, usar nombres y apellidos
            label = `${ent.nombres ?? ''} ${ent.apellidos ?? ''}`.trim();
          }

          // Si aún no hay texto visible, poner un fallback
          if (!label) {
            label = '(Sin nombre)';
          }

          return {
            ...ent,
            razon_social: label  // Sobrescribe con el valor visible
          };

        });
      },
      error: err => {
      console.log(err);
      }

    });


  }

  openNew() {
    this.campaniaEntidad = this.getEmptyEntidad();
    this.submitted = false;
    this.entidadDialog = true;
    this.isEdit = false;
  }

  editEntidad(entidad: CampaniaEntidad) {
    this.campaniaEntidad = { ...entidad };
    this.entidadDialog = true;
    this.isEdit = true;
  }



  saveEntidad() {
    this.submitted = true;


    if (!this.campaniaEntidad.id_entidad || !this.campaniaEntidad.id_campania) {
      console.error("Faltan id_entidad o id_campania");
      return;
    }

    if (this.isEdit) {
      this.campaniaEntidad.usu_ult_modificacion=this.storageService.getCurrentUsr()?.username;

      this.campaniaEntidadService
        .update(this.campaniaEntidad.id_entidad, this.campaniaEntidad.id_campania, this.campaniaEntidad)
        .subscribe({
          next: () => {
            this.loadEntidadesCampanias();
            this.entidadDialog = false;
          },
          error: err => console.error("Error al actualizar:", err)
        });
    } else {

      this.campaniaEntidad.usu_creacion=this.storageService.getCurrentUsr()?.username;

      this.campaniaEntidadService
        .create(this.campaniaEntidad)
        .subscribe({
          next: () => {
            this.loadEntidadesCampanias();
            this.entidadDialog = false;
          },
          error: err => console.error("Error al crear:", err)
        });
    }

  }

  getEmptyEntidad(): CampaniaEntidad {
    return {
      razon_social: '',
      nom_campania: '',
      activo: true,
      usu_creacion: '',
      fec_creacion: new Date()
    };
  }


  deleteEntidadConfirm(entidad: any) {
    this.confirmationService.confirm({
      message: `¿Estás seguro de que deseas eliminar a "${entidad.nombres}"?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí',
      rejectLabel: 'No',
      accept: () => {

        this.campaniaEntidad.usu_eliminacion=this.storageService.getCurrentUsr()?.username;

        this.campaniaEntidadService.darBaja(entidad.id_entidad, entidad.id_campania,this.campaniaEntidad).subscribe(() => {
          this.loadEntidades();// recargar lista
        });


      }
    });
  }

  loadEntidades() {
    this.entidadService.getAll().subscribe({
      next: (data) => {
        this.entidades = data.map((ent: any) => {
            // Construir un label visible para el combo
            let label = ent.razon_social;
            if (!label || label.trim() === '') {
              // Si no tiene razón social, usar nombres y apellidos
              label = `${ent.nombres ?? ''} ${ent.apellidos ?? ''}`.trim();
            }

            // Si aún no hay texto visible, poner un fallback
            if (!label) {
              label = '(Sin nombre)';
            }

            return {
              ...ent,
              razon_social: label  // Sobrescribe con el valor visible
            };

        });
      },
      error: (err) => console.error('Error cargando entidades', err)
    });
  }

  loadCampanias() {
    this.campaniaService.getAll().subscribe({
      next: (data) => this.campanias = data,
      error: (err) => console.error('Error cargando campañas', err)
    });
  }
}
