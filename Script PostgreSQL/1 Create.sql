CREATE TABLE tb_auditoria (
    id_auditoria SERIAL PRIMARY KEY,
    modulo VARCHAR(100) NOT NULL,       -- ej: "Campañas", "Entidades"
    accion VARCHAR(200) NOT NULL,       -- ej: "CREAR", "ACTUALIZAR", "ELIMINAR"
    descripcion TEXT,                   -- detalle de la acción
    usu_creacion varchar(20) not null,
	fec_creacion timestamp not NULL DEFAULT CURRENT_TIMESTAMP
);



CREATE TABLE public.tb_seguridad_autorizaciones (
	cod_aplicacion character(2) NOT NULL,
	grupo character(6) NOT NULL,
	concepto character(6) NOT NULL,
	cod_perfil character(20) NOT NULL,
	opcion_agregar_flag character(1) NULL,
	opcion_modificar_flag character(1) NULL,
	opcion_borrar_flag character(1) NULL,
 CONSTRAINT PK_seg_autorizaciones PRIMARY KEY  
(cod_aplicacion,grupo,concepto,cod_perfil));



CREATE TABLE public.tb_aplicaciones_mast (
	cod_aplicacion CHARACTER(2) NOT NULL,
	descripcion_corta varchar(20) NULL,
	estado CHARACTER(1) NULL,
 CONSTRAINT PK_Aplicaciones_Mast PRIMARY KEY (cod_aplicacion) 
);



CREATE TABLE public.tb_seguridad_grupo(
    cod_aplicacion CHARACTER(2) NOT NULL,
	grupo CHARACTER(6) NOT NULL,
	descripcion varchar(30) NULL,
CONSTRAINT PK_Seguridad_Grupo primary key(cod_aplicacion, grupo)
);


CREATE TABLE public.tb_seguridad_concepto (
	cod_aplicacion CHARACTER(2) NOT NULL,
	grupo CHARACTER(6) NOT NULL,
	concepto CHARACTER(6) NOT NULL,
	descripcion varchar(30) NULL,
	tipo_objeto CHARACTER(1) NULL,
	objeto varchar(50) NULL,
    objeto_window varchar(80) NULL,
 CONSTRAINT PK_Seguridad_Concepto  PRIMARY KEY  (cod_aplicacion,grupo,concepto)
);




CREATE TABLE public.tb_perfil (
	cod_perfil varchar(20) NOT NULL,
	nombre_perfil varchar(100) NULL,
	activo bit not NULL,
	usu_creacion varchar(20) not null,
	fec_creacion timestamp not null,
	usu_ult_modificacion varchar(20) null,
	fec_ult_modificacion timestamp null,
	ind_eliminacion bit NULL,
	usu_eliminacion varchar(20) null,
	fec_eliminacion timestamp null,
	CONSTRAINT PK_tb_perfil PRIMARY KEY (cod_perfil)
);
 

CREATE TABLE public.tb_tipo_documento (
	id_tipo_documento int4 NOT NULL,
	nom_tipo_documento varchar(100) NULL,
	activo bit not NULL,
	usu_creacion varchar(20) not null,
	fec_creacion timestamp not null,
	usu_ult_modificacion varchar(20) null,
	fec_ult_modificacion timestamp null,
	ind_eliminacion bit NULL,
	usu_eliminacion varchar(20) null,
	fec_eliminacion timestamp null,
	CONSTRAINT PK_tb_tipo_documento PRIMARY KEY (id_tipo_documento)
);
 
CREATE TABLE public.tb_campania (
	id_campania serial4 NOT NULL,
	nom_campania varchar(300) NULL,
	fec_inicio date NULL,
	fec_fin date NULL,
	activo bit not NULL,
	usu_creacion varchar(20) not null,
	fec_creacion timestamp not null,
	usu_ult_modificacion varchar(20) null,
	fec_ult_modificacion timestamp null,
	ind_eliminacion bit NULL,
	usu_eliminacion varchar(20) null,
	fec_eliminacion timestamp null,
	CONSTRAINT PK_tb_campania PRIMARY KEY (id_campania)
);


CREATE TABLE public.tb_entidad (
	id_entidad serial4 NOT NULL,
	id_tipo_documento int4 NULL,
	num_tipo_documento varchar(11) NULL,
	nombres varchar(300) NULL,
	apellidos varchar(300) NULL,
	razon_social varchar(300) NULL,
	activo bit not NULL,
	usu_creacion varchar(20) not null,
	fec_creacion timestamp not null,
	usu_ult_modificacion varchar(20) null,
	fec_ult_modificacion timestamp null,
	ind_eliminacion bit NULL,
	usu_eliminacion varchar(20) null,
	fec_eliminacion timestamp null,
	CONSTRAINT FK_tb_entidad__tb_tipo_documento FOREIGN KEY (id_tipo_documento) REFERENCES public.tb_tipo_documento(id_tipo_documento),
	CONSTRAINT PK_tb_entidad PRIMARY KEY (id_entidad)
);




CREATE TABLE public.tb_campania_entidad (
	id_campania int4 NOT NULL,
	id_entidad int4 NOT NULL,
	activo bit not NULL,
	usu_creacion varchar(20) not null,
	fec_creacion timestamp not null,
	usu_ult_modificacion varchar(20) null,
	fec_ult_modificacion timestamp null,
	ind_eliminacion bit NULL,
	usu_eliminacion varchar(20) null,
	fec_eliminacion timestamp null,
	CONSTRAINT FK_tb_campania_entidad__id_campania FOREIGN KEY (id_campania) REFERENCES public.tb_campania(id_campania),
	CONSTRAINT FK_tb_campania_entidad__id_entidad FOREIGN KEY (id_entidad) REFERENCES public.tb_entidad(id_entidad),
	CONSTRAINT PK_tb_campania_entidad PRIMARY KEY (id_entidad, id_campania)
);






CREATE TABLE public.tb_usuario (
    id_usuario SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password TEXT NOT NULL,
    cod_perfil varchar(20) NOT NULL,
	secret_2fa VARCHAR(32),
	email VARCHAR(255),
	nombres VARCHAR(255),
	apellidos VARCHAR(255),
	fec_inicio date NULL,
	fec_fin date NULL,
	activo bit not NULL,
	usu_creacion varchar(20) not null,
	fec_creacion timestamp not NULL DEFAULT CURRENT_TIMESTAMP,
	usu_ult_modificacion varchar(20) null,
	fec_ult_modificacion timestamp null,
	ind_eliminacion bit NULL,
	usu_eliminacion varchar(20) null,
	fec_eliminacion timestamp null,
    FOREIGN KEY (cod_perfil) REFERENCES tb_perfil(cod_perfil)
);

create table public.tb_parametro(
id_parametro serial primary key,
nom_parametro varchar(300),
valor varchar(50),
valor2 varchar(50),
id_parametro_padre int,
observacion varchar(300),
estado CHARACTER(1) NULL
);







-- Tabla de Agentes
CREATE TABLE tb_agente (
    id_agente SERIAL PRIMARY KEY,
    nombre VARCHAR(100),
    habilidades TEXT,
    turno VARCHAR(50),
	activo bit not NULL,
	usu_creacion varchar(20) not null,
	fec_creacion timestamp not NULL DEFAULT CURRENT_TIMESTAMP,
	usu_ult_modificacion varchar(20) null,
	fec_ult_modificacion timestamp null,
	ind_eliminacion bit NULL,
	usu_eliminacion varchar(20) null,
	fec_eliminacion timestamp null,
	id_entidad int
);



-- Tabla Estados de Audios
CREATE TABLE public.tb_estado (
    id_estado int not null,
    nombre_estado varchar(300) not null,
	CONSTRAINT tb_estado_pkey PRIMARY KEY (id_estado)
);

-- Tabla de Audios
CREATE TABLE public.tb_audio (
	id_audio serial4 NOT NULL,
	nombre_archivo varchar(255) NULL,
	fecha_grabacion timestamp NULL,
	duracion int4 NULL,
	formato varchar(50) NULL,
	id_llamada int4 NULL,
	id_mongo text NULL,
	id_estado int4 NULL,
	id_agente int4 NULL,
	texto_transcrito TEXT,
    sentimiento VARCHAR(20),
    puntaje_sentimiento NUMERIC(5, 2),
    categoria VARCHAR(100),
    probabilidad NUMERIC(5,2),
    modelo VARCHAR(50),
    fecha_clasificacion TIMESTAMP,
	CONSTRAINT tb_audio_pkey PRIMARY KEY (id_audio)
);


-- public.tb_audio foreign keys

ALTER TABLE public.tb_audio ADD CONSTRAINT tb_audio_id_estado_fkey FOREIGN KEY (id_estado) REFERENCES public.tb_estado(id_estado);







