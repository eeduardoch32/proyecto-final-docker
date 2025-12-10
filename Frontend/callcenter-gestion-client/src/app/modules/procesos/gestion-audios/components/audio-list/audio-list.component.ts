import {Component, OnInit } from '@angular/core';
import {AudioService} from "../../services/audio.service";
import {Audio} from "../../models/audio.model";
import {AgenteService} from "../../../../mantenimientos/agentes/services/agente.service";
import {Agente} from "../../../../mantenimientos/agentes/models/agente.model";
import {ConfirmationService, MessageService} from "primeng/api";

@Component({
  selector: 'app-audio-list',
  templateUrl: './audio-list.component.html',
  styleUrls: ['./audio-list.component.scss'],
  providers: [ConfirmationService, MessageService]

})
export class AudioListComponent implements OnInit {


  dataAgentes: Agente[] = [];
  agenteOptions: any[] = [];
  estadoOptions: any[] = [];

  filtros = {
    id_agente: 0,
    id_estado: 0,
    fecha_inicio: null,
    fecha_fin: null
  };

  estados = [
    { id_estado: 1, nombre_estado: 'PENDIENTE VALIDACION' },
    { id_estado: 2, nombre_estado: 'RECHAZADO' },
    { id_estado: 3, nombre_estado: 'VALIDO (CARGADO)' },
    { id_estado: 4, nombre_estado: 'TRANSCRITO' },
    { id_estado: 5, nombre_estado: 'CLASIFICADO' },
    { id_estado: 6, nombre_estado: 'ANULADO' }
  ];

  audios: Audio[] = [];



  // Agente seleccionado
  idAgenteSeleccionado: number = 0;

  fechaGrabacion: string = '';

  archivosSeleccionados: File[] = [];
  transcripcion: string | null = null;


  loadingTranscripcion = false;
   loading= false;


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
    this.cargarEstados();
   // this.loadAudios();
    console.log("agenteOptions", this.agenteOptions);
    console.log("estadoOptions", this.estadoOptions);

    this.filtros.id_estado = 0;   // ✅ Estado Todos por defecto
    this.filtros.id_agente = 0;
    this.filtros.fecha_inicio = null;
    this.filtros.fecha_fin = null;
    this.buscarAudios();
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

  cargarEstados() {
    this.estadoOptions = [
      { label: 'Todos', value: 0 },
      ...this.estados.map(e => ({
        label: e.nombre_estado,
        value: e.id_estado
      }))
    ];
  }


  limpiarFiltros() {
    this.filtros = {
      id_agente: 0,
      id_estado: 0,
      fecha_inicio: null,
      fecha_fin: null
    };
    this.buscarAudios();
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

  onArchivoSeleccionado(event: any): void {
    if (event.target.files && event.target.files.length > 0) {
      this.archivosSeleccionados = Array.from(event.target.files);
    }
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
          this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Subida exitosa' });
          console.log('Subida exitosa:', res);
          this.buscarAudios()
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







  confirmarAnulacion(idAudio: number) {
    this.confirmationService.confirm({
      message: '¿Estás seguro de eliminar este audio?',
      accept: () => {
        this.anularAudio(idAudio);
      }
    });
  }

  anularAudio(id_audio: any) {
    this.audioService.anularAudio(id_audio).subscribe(data => {
      this.buscarAudios();
    })
  }

  modalVisible = false;


  abrirModal() {
    this.modalVisible = true;
  }

  buscarAudios() {
    this.audioService.bandeja(this.filtros).subscribe(data => {

      this.audios = data.sort((a, b) => {
        return new Date(b.fecha_grabacion).getTime() - new Date(a.fecha_grabacion).getTime();
      });

    });
  }



  recargarLista(): void {
    this.buscarAudios(); // o el método que ya tienes para refrescar la tabla
  }

  validarAudio(id_audio: number) {
    this.loadingTranscripcion = true; //

    this.audioService.validarAudio(id_audio).subscribe({

        next: (resp: any) => {
          this.messageService.add({
            severity: 'success',
            summary: 'Validación',
            detail: resp.mensaje
          });
          this.recargarLista(); // vuelve a cargar la tabla
        },
        error: (err) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: err.error.detail || 'No se pudo validar el audio'
          });
        },
        complete: () => {
          this.loadingTranscripcion = false;
        }
      });
  }


}
