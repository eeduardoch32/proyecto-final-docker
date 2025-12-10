export interface Usuario {
  id_usuario?: number;
  username: string;
  password: string;
  cod_perfil: string;
  secret_2fa?: string;
  email?: string;
  nombres?: string;
  apellidos?: string;
  fec_inicio: Date | null;
  fec_fin: Date | null;

  activo?: boolean;
  usu_creacion?: string;
  fec_creacion?: Date;
  usu_ult_modificacion?: string;
  fec_ult_modificacion?: Date;
  ind_eliminacion?: boolean;
  usu_eliminacion?: string;
  fec_eliminacion?: Date;

}

