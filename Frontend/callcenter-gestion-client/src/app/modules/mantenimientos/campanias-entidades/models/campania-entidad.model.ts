export interface CampaniaEntidad {

  id_entidad?: number;
  id_campania?: number;
  razon_social?: string;
  nombres?: string;
  apellidos?: string;
  nom_campania?: string;
  activo?: boolean;
  usu_creacion?: string;
  fec_creacion?: Date;
  usu_ult_modificacion?: string;
  fec_ult_modificacion?: Date;
  ind_eliminacion?: boolean;
  usu_eliminacion?: string;
  fec_eliminacion?: Date;

}
