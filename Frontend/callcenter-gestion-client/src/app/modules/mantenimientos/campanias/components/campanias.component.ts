import { Component, OnInit } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import {CampaniaService} from "../services/campania.service";
import {Campania} from "../models/campania.model";
import {StorageService} from "../../../../core/services/storage/storage.service";


@Component({
  selector: 'app-cliente',
  templateUrl: './campanias.component.html',
  styleUrls: ['./campanias.component.scss'],
  providers: [ConfirmationService, MessageService]
})
export class CampaniasComponent implements OnInit {
  campanias: Campania[] = [];
  campaniaDialog: boolean = false;
  campania: Campania = this.getEmptyCampania();
  submitted: boolean = false;
  isEdit: boolean = false;

  estados = [
    { label: 'Activo', value: true },
    { label: 'Inactivo', value: false }
  ];

  constructor(private campaniaService: CampaniaService,
              private confirmationService: ConfirmationService,
              private storageService: StorageService
  ) {}

  ngOnInit() {
    this.loadCampanias();
  }

  loadCampanias() {
    this.campaniaService.getAll().subscribe(data => this.campanias = data);
  }

  openNew() {
    this.campania = this.getEmptyCampania();
    this.submitted = false;
    this.campaniaDialog = true;
    this.isEdit = false;
  }

  editCampania(campania: Campania) {
    this.campania = { ...campania };
    this.campaniaDialog = true;
    this.isEdit = true;
    console.log(this.campania);
    console.log(campania);
  }



  saveCampania() {
    this.submitted = true;

    if (this.isEdit && this.campania.id_campania) {
      this.campania.usu_ult_modificacion=this.storageService.getCurrentUsr()?.username;

      this.campaniaService.update(this.campania.id_campania, this.campania).subscribe(() => {
        this.loadCampanias();
        this.campaniaDialog = false;
      });
    } else {
      this.campania.usu_creacion=this.storageService.getCurrentUsr()?.username;

      this.campaniaService.create(this.campania).subscribe(() => {
        this.loadCampanias();
        this.campaniaDialog = false;
      });
    }
  }

  getEmptyCampania(): Campania {
    return {
      nom_campania: '',
      fec_inicio: undefined,
      fec_fin: undefined,
      activo: true,
      fec_creacion: new Date(),
      usu_creacion: '',
      ind_eliminacion: false
    };
  }


  deleteCampaniaConfirm(campania: any) {
    this.confirmationService.confirm({
      message: `¿Estás seguro de que deseas eliminar a "${campania.nom_campania}"?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí',
      rejectLabel: 'No',
      accept: () => {
        this.campania.usu_eliminacion=this.storageService.getCurrentUsr()?.username;
        this.campaniaService.darBaja(campania.id_campania,this.campania).subscribe(() => {
          this.loadCampanias();// recargar lista
        });

      }
    });
  }
}
