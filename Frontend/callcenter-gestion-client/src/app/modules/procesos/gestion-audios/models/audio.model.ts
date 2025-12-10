import {Estado} from "./estado.model";
import {Agente} from "../../../mantenimientos/agentes/models/agente.model";

export interface Audio {
  id_audio?: number;
  nombre_archivo: string;
  fecha_grabacion: Date;
  duracion?: number;
  formato?: string;
  ubicacion?: string;
  id_llamada?: number;
  id_mongo?: string;
  estado?: Estado;
  agente?: Agente;
}
