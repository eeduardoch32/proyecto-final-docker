import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import {Agente} from "../../../../mantenimientos/agentes/models/agente.model";
import {AudioService} from "../../services/audio.service";
import {AgenteService} from "../../../../mantenimientos/agentes/services/agente.service";
import {ConfirmationService, MessageService} from "primeng/api";


@Component({
  selector: 'app-upload-manual',
  templateUrl: './upload-manual.component.html'
})
export class UploadManualComponent implements OnInit {
  @Output() uploaded = new EventEmitter<void>();

  visible = false;

  show(): void {
    this.visible = true;
  }

  hide(): void {
    this.visible = false;
  }

  agenteOptions: any[] = [];
  estadoOptions: any[] = [];


  dataAgentes: Agente[] = [];
  idAgenteSeleccionado: number = 0;
  modalVisible = false;
  fechaGrabacion: string = '';

  archivosSeleccionados: File[] = [];

  constructor(
    private audioService: AudioService,
    private agenteService: AgenteService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService) {}

  ngOnInit(): void {
    const ahora = new Date();

    // Formatear la fecha para el input datetime-local (yyyy-MM-ddTHH:mm)
    this.fechaGrabacion = this.formatDateToInput(ahora);

    this.cargarAgentes();
  }

  onArchivoSeleccionado(event: any): void {
    if (event.target.files && event.target.files.length > 0) {
      this.archivosSeleccionados = Array.from(event.target.files);
    }
  }


  formatDateToInput(date: Date): string {
    const year = date.getFullYear();
    const month = this.padZero(date.getMonth() + 1);
    const day = this.padZero(date.getDate());
    const hours = this.padZero(date.getHours());
    const minutes = this.padZero(date.getMinutes());
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  }


  padZero(value: number): string {
    return value < 10 ? '0' + value : value.toString();
  }



  subirArchivos(): void {
    if (this.archivosSeleccionados.length === 0 || !this.idAgenteSeleccionado) return;

    this.archivosSeleccionados.forEach((archivo) => {

      const formData = new FormData();
      formData.append('file', archivo);
      formData.append('usuario', 'RCHAVEZ');
      if (this.idAgenteSeleccionado !== null) {
        formData.append('id_agente', this.idAgenteSeleccionado.toString());
      } else {
        console.error('Debe seleccionar un agente');
        return;
      }
      formData.append('id_llamada', '1');
      formData.append('fecha_grabacion', this.fechaGrabacion);


      this.audioService.subirAudio(formData).subscribe({
        next: (res) => {
          this.uploaded.emit();
          this.hide();
          this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Subida exitosa' });
          console.log('Subida exitosa:', res);
          //this.buscarAudios()
        },
        error: (err) => {
          console.error('Error al subir audio:', err);
        }
      });
    });

    //alert('Subida completada');
    this.archivosSeleccionados = [];
    this.idAgenteSeleccionado = 0;
    this.modalVisible = false;

  }

  cargarAgentes() {
    this.agenteService.getAll().subscribe(data => {
      this.dataAgentes = data;
      this.agenteOptions = [
        { label: 'Todos', value: 0 },
        ...this.dataAgentes.map(a => ({
          label: a.nombre,
          value: a.id_agente
        }))
      ];
    });
  }
}
