export interface Agente {
  id_agente?: number;
  nombre?: string;
  habilidades?: string;
  turno?: string;

  id_entidad?: number;
  activo?: boolean;
  usu_creacion?: string;
  fec_creacion?: Date;
  usu_ult_modificacion?: string;
  fec_ult_modificacion?: Date;
  ind_eliminacion?: boolean;
  usu_eliminacion?: string;
  fec_eliminacion?: Date;

}
