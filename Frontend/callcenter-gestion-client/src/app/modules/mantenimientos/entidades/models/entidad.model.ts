export interface Entidad {

  id_entidad?: number;
  id_tipo_documento: number;
  num_tipo_documento?: string;
  nombres?: string;
  apellidos?: string;
  razon_social?: string;
  activo?: boolean;
  usu_creacion?: string;
  fec_creacion?: Date;
  usu_ult_modificacion?: string;
  fec_ult_modificacion?: Date;
  ind_eliminacion?: boolean;
  usu_eliminacion?: string;
  fec_eliminacion?: Date;
  nom_tipo_documento?: string;

}
