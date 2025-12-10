


insert into public.tb_perfil 
(cod_perfil,nombre_perfil,activo,usu_creacion, fec_creacion) 
values 
('CC_ADMIN','Administrador',B'1','RCHAVEZ',current_timestamp),
('CC_SUPERVISOR','Supervisor',B'1','RCHAVEZ',current_timestamp),
('CC_GERENTE','Gerente',B'1','RCHAVEZ',current_timestamp);



 INSERT INTO tb_aplicaciones_mast (cod_aplicacion ,descripcion_corta ,estado)
 VALUES ('CC','CallCenter','A'); 


insert into public.tb_seguridad_grupo (cod_aplicacion, grupo ,descripcion)
values
('CC','GRUPO1','Procesos'),
('CC','GRUPO2','Mantenimientos'),
('CC','GRUPO3','Reportes'),
('CC','SYSTEM','System');


INSERT INTO public.tb_seguridad_concepto
(cod_aplicacion,grupo,concepto,descripcion,tipo_objeto,objeto ,objeto_window)
     VALUES
	 ('CC','SYSTEM','SECADM','Administracion de Seguridad','N',NULL,NULL);


INSERT INTO public.tb_Seguridad_concepto
(cod_aplicacion,grupo,concepto,Descripcion,tipo_objeto,objeto,objeto_window)
     VALUES
	 ('CC','GRUPO1','CON001','Gestión de Audios - Ver','W','PR_AU_VE',''),
	 ('CC','GRUPO1','CON002','Gestión de Audios - Crear','W','PR_AU_CR',''),
	 ('CC','GRUPO1','CON003','Gestión de Audios - Editar','W','PR_AU_ED',''),
	 ('CC','GRUPO1','CON004','Gestión de Audios - Eliminar','W','PR_AU_EL',''),


	 ('CC','GRUPO1','CON005','Gestión de Métricas - Ver','W','PR_ME_VE',''),
	 ('CC','GRUPO1','CON006','Gestión de Métricas - Crear','W','PR_ME_CR',''),
	 ('CC','GRUPO1','CON007','Gestión de Métricas - Editar','W','PR_ME_ED',''),
	 ('CC','GRUPO1','CON008','Gestión de Métricas - Eliminar','W','PR_ME_EL','');



INSERT INTO public.tb_Seguridad_Concepto
(cod_aplicacion,grupo,concepto,Descripcion,tipo_objeto,objeto,objeto_window)
     VALUES
	 ('CC','GRUPO2','CON001','Usuario - Ver','W','MN_US_VE',''),
	 ('CC','GRUPO2','CON002','Usuario - Crear','W','MN_US_CR',''),
	 ('CC','GRUPO2','CON003','Usuario - Editar','W','MN_US_ED',''),
	 ('CC','GRUPO2','CON004','Usuario - Eliminar','W','MN_US_EL',''),

	 ('CC','GRUPO2','CON005','Entidad - Ver','W','MN_EN_VE',''),
	 ('CC','GRUPO2','CON006','Entidad - Crear','W','MN_EN_CR',''),
	 ('CC','GRUPO2','CON007','Entidad - Editar','W','MN_EN_ED',''),
	 ('CC','GRUPO2','CON008','Entidad - Eliminar','W','MN_EN_EL',''),
	 
	 ('CC','GRUPO2','CON009','Campania - Ver','W','MN_CA_VE',''),
	 ('CC','GRUPO2','CON010','Campania - Crear','W','MN_CA_CR',''),
	 ('CC','GRUPO2','CON011','Campania - Editar','W','MN_CA_ED',''),
	 ('CC','GRUPO2','CON012','Campania - Eliminar','W','MN_CA_EL',''),
	 
	 ('CC','GRUPO2','CON013','EntCampania - Ver','W','MN_ENCA_VE',''),
	 ('CC','GRUPO2','CON014','EntCampania - Crear','W','MN_ENCA_CR',''),
	 ('CC','GRUPO2','CON015','Campania - Editar','W','MN_ENCA_ED',''),
	 ('CC','GRUPO2','CON016','Campania - Eliminar','W','MN_ENCA_EL',''),
	 
	 ('CC','GRUPO2','CON017','Agente - Ver','W','MN_AG_VE',''),
	 ('CC','GRUPO2','CON018','Agente - Crear','W','MN_AG_CR',''),
	 ('CC','GRUPO2','CON019','Agente - Editar','W','MN_AG_ED',''),
	 ('CC','GRUPO2','CON020','Agente - Eliminar','W','MN_AG_EL',''),

	 ('CC','GRUPO2','CON021','Cliente - Ver','W','MN_CL_VE',''),
     ('CC','GRUPO2','CON022','Cliente - Crear','W','MN_CL_CR',''),
	 ('CC','GRUPO2','CON023','Auditoria - Ver','W','MN_AU_VE',''); 
	 
	 
INSERT INTO public.tb_Seguridad_concepto
(cod_aplicacion,grupo,concepto,Descripcion,tipo_objeto,objeto,objeto_window)
     VALUES
	 
	 ('CC','GRUPO3','CON001','Dashboard-Adm - Ver','W','DA_ADM_VE',''),
	 ('CC','GRUPO3','CON002','Dashboard-Ger - Ver','W','DA_GER_VE',''),
	 ('CC','GRUPO3','CON003','Dashboard-Sup - Ver','W','DA_SUP_VE','');	 
	 

	 
INSERT INTO public.tb_seguridad_autorizaciones 
(cod_aplicacion ,grupo ,concepto ,cod_perfil ,opcion_agregar_flag ,opcion_modificar_flag ,opcion_borrar_flag)
VALUES	('CC','GRUPO1','CON001','CC_ADMIN',NULL,NULL,NULL), 
		('CC','GRUPO1','CON002','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO1','CON003','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO1','CON004','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO1','CON005','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO1','CON006','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO1','CON007','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO1','CON008','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO1','CON009','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO1','CON010','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO1','CON011','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO1','CON012','CC_ADMIN',NULL,NULL,NULL),
		
		
		('CC','GRUPO2','CON001','CC_ADMIN',NULL,NULL,NULL), 
		('CC','GRUPO2','CON002','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO2','CON003','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO2','CON004','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO2','CON005','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO2','CON006','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO2','CON007','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO2','CON008','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO2','CON009','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO2','CON010','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO2','CON011','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO2','CON012','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO2','CON013','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO2','CON014','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO2','CON015','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO2','CON016','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO2','CON017','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO2','CON018','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO2','CON019','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO2','CON020','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO2','CON021','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO2','CON022','CC_ADMIN',NULL,NULL,NULL),
		('CC','GRUPO2','CON023','CC_ADMIN',NULL,NULL,NULL); 
		
		
INSERT INTO public.tb_seguridad_autorizaciones 
(cod_aplicacion ,grupo ,concepto ,cod_perfil ,opcion_agregar_flag ,opcion_modificar_flag ,opcion_borrar_flag)
VALUES	
('CC','GRUPO3','CON001','CC_ADMIN',NULL,NULL,NULL), 	
('CC','GRUPO3','CON002','CC_ADMIN',NULL,NULL,NULL), 
('CC','GRUPO3','CON003','CC_ADMIN',NULL,NULL,NULL);	
		
           


-- Insertar usuarios
INSERT INTO public.tb_usuario (username,"password",cod_perfil,secret_2fa,email,nombres,apellidos,fec_inicio,fec_fin,activo,usu_creacion,fec_creacion,usu_ult_modificacion,fec_ult_modificacion,ind_eliminacion,usu_eliminacion,fec_eliminacion) VALUES
	 ('KCACERES','$2b$12$Ac38aHL9qZWoZwFF2ClrmOxhA1XP135vjA8x3l0kSNBcrMl79ClIq','CC_ADMIN','JBSWY3DPEHPK3PXP','KCACERES@GMAIL.COM','KAREN','CACERES',NULL,NULL,'1','CC_ADMIN','2025-11-02 19:57:15.973',NULL,NULL,'0',NULL,NULL),
	 ('BROJAS','$2b$12$Ac38aHL9qZWoZwFF2ClrmOxhA1XP135vjA8x3l0kSNBcrMl79ClIq','CC_SUPERVISOR','JBSWY3DPEHPK3PXP','BRROJAS@GMAIL.COM','BRINNER','ROJAS',NULL,NULL,'1','CC_ADMIN','2025-11-02 20:00:38.508',NULL,NULL,'0',NULL,NULL),
	 ('DCHAVEZ','$2b$12$Ac38aHL9qZWoZwFF2ClrmOxhA1XP135vjA8x3l0kSNBcrMl79ClIq','CC_GERENTE','JBSWY3DPEHPK3PXP','DCHAVEZ@GMAIL.COM','DEMIR','CHAVEZ',NULL,NULL,'1','CC_ADMIN','2025-11-02 20:01:01.147',NULL,NULL,'0',NULL,NULL),
	 ('RCHAVEZ','$2b$12$Ac38aHL9qZWoZwFF2ClrmOxhA1XP135vjA8x3l0kSNBcrMl79ClIq','CC_ADMIN','JBSWY3DPEHPK3PXP','RCHAVEZ@GMAIL.COM','RAUL','CHAVEZ','2025-11-02','2025-11-30','1','CC_ADMIN','2025-10-06 19:23:11.393323',NULL,NULL,'0',NULL,NULL),
	 ('MSILVA','$2b$12$Ac38aHL9qZWoZwFF2ClrmOxhA1XP135vjA8x3l0kSNBcrMl79ClIq','CC_ADMIN','JBSWY3DPEHPK3PXP','MSILVA@GMAIL.COM','MARIO','SILVA','2025-11-01','2025-11-30','1','CC_ADMIN','2025-11-02 19:45:22.48',NULL,NULL,'0',NULL,NULL);


INSERT INTO public.tb_tipo_documento (id_tipo_documento, nom_tipo_documento, activo, usu_creacion,fec_creacion)
values
(1,'DNI',B'1','ADMIN',CURRENT_TIMESTAMP),
(2,'RUC',B'1','ADMIN',CURRENT_TIMESTAMP);


INSERT INTO public.tb_entidad (id_tipo_documento, num_tipo_documento, nombres, apellidos, razon_social, activo, usu_creacion, fec_creacion, ind_eliminacion) 
VALUES(2, '20202152011', '', '', 'PETITO SAC',B'1','CC_ADMIN',CURRENT_TIMESTAMP,B'0');


INSERT INTO public.tb_campania (nom_campania, fec_inicio, fec_fin, activo, usu_creacion, fec_creacion, ind_eliminacion)
values
('SIN CAMPAÑA', NULL, NULL, B'1','CC_ADMIN',CURRENT_TIMESTAMP,B'0'),
('DIA DE LA MADRE', '2025-05-05', '2025-05-14',B'1','CC_ADMIN',CURRENT_TIMESTAMP,B'0'),
('DIA DEL PADRE',  '2025-06-09','2025-06-18',B'1','CC_ADMIN',CURRENT_TIMESTAMP,B'0');


INSERT INTO public.tb_campania_entidad (id_campania,id_entidad, activo, usu_creacion, fec_creacion, ind_eliminacion)
VALUES(1, 1, B'1','CC_ADMIN',CURRENT_TIMESTAMP,B'0');


-----


-- Insertar un agente de ejemplo
INSERT INTO tb_agente (nombre, habilidades, turno,activo, usu_creacion, fec_creacion, ind_eliminacion)
VALUES
  ('Ana Ruiz', 'Comunicación, Resolución de conflictos, Manejo de CRM', 'Mañana', B'1','CC_ADMIN',CURRENT_TIMESTAMP,B'0');


---

INSERT INTO public.tb_estado (id_estado,nombre_estado) 
VALUES
	 (1,'PENDIENTE VALIDACION'),
	 (2,'RECHAZADO'),
	 (3,'VALIDO (CARGADO)'),
	 (4,'TRANSCRITO'),
	 (5,'ANALIZADO SENTIMIENTO'),
	 (6,'CLASIFICADO'),
	 (7,'ANULADO');
	 
