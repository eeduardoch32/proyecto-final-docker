import { Component, OnInit } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import {Auditoria} from "../models/auditoria.model";
import {AuditoriaService} from "../services/auditoria.service";

@Component({
  selector: 'app-agentes',
  templateUrl: './auditorias.component.html',
  styleUrls: ['./auditorias.component.scss'],
  providers: [ConfirmationService, MessageService]
})
export class AuditoriasComponent implements OnInit {
    auditorias: Auditoria[] = [];

    constructor(private auditoriaService: AuditoriaService,
      private confirmationService: ConfirmationService) {}

    ngOnInit() {
      this.loadAuditorias();
    }

    loadAuditorias() {
      this.auditoriaService.getAll().subscribe(data => this.auditorias = data);
    }

  descargarCSV() {
    this.auditoriaService.exportarCSV().subscribe((data: Blob) => {
      const url = window.URL.createObjectURL(data);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'auditorias.csv';
      a.click();
      window.URL.revokeObjectURL(url);
    });
  }


  }
