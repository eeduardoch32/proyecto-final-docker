import { Component, OnInit } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Usuario } from 'src/app/modules/mantenimientos/usuarios/models/usuario.model';
import {UsuarioService} from "../services/usuario.service";

@Component({
  selector: 'app-usuarios',
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.scss'],
  providers: [ConfirmationService, MessageService]
})
export class UsuariosComponent implements OnInit {
    usuarios: Usuario[] = [];
    usuarioDialog: boolean = false;
    usuario: Usuario = this.getEmptyUsuario();
    submitted: boolean = false;
    isEdit: boolean = false;

    constructor(private usuarioService: UsuarioService,
                private confirmationService: ConfirmationService,
                private messageService: MessageService) { }

    ngOnInit() {
      this.loadUsuarios();
    }

  codPerfilOptions = [
    { label: 'ADMINISTRADOR', value: 'CC_ADMIN' },
    { label: 'SUPERVISOR', value: 'CC_SUPERVISOR' },
    { label: 'GERENTE', value: 'CC_GERENTE' }
  ];

    loadUsuarios() {

      this.usuarioService.getAll().subscribe(data => {
        // ordenamos por username ascendente
        this.usuarios = data.sort((a, b) =>
          a.username.localeCompare(b.username)
        );
      });


    }

    openNew() {
      this.usuario = this.getEmptyUsuario();
      this.submitted = false;
      this.usuarioDialog = true;
      this.isEdit = false;
    }

    editUsuario(usuario: Usuario) {
      this.usuario = { ...usuario };
      this.usuarioDialog = true;
      this.isEdit = true;

      console.log("usuario: "+usuario);
      console.log("id_usuario: "+this.usuario.id_usuario);
      console.log("username: "+this.usuario.username);
      console.log("password: "+this.usuario.password);
      console.log("secret_2fa: "+this.usuario.secret_2fa);
      console.log("fec_creacion: "+this.usuario.fec_creacion);
      console.log("cod_perfil: "+this.usuario.cod_perfil);
      console.log("fec_inicio: "+this.usuario.fec_inicio);
      console.log("fec_fin: "+this.usuario.fec_fin);
    }
  /*
    deleteAgente(cliente: Agente) {
      if (cliente.id_agente) {
        this.agenteService.delete(cliente.id_agente).subscribe(() => this.loadAgentes());
      }
    }
      */

    saveUsuario() {
      this.submitted = true;
      this.usuario.activo=true;
      console.log('usuario: ' + this.usuario);

      if (this.isEdit && this.usuario.id_usuario) {
        this.usuarioService.update(this.usuario.id_usuario, this.usuario).subscribe(() => {
          this.loadUsuarios();
          this.usuarioDialog = false;
        });
      } else {
        this.usuario.usu_creacion='CC_ADMIN';
        this.usuario.secret_2fa='JBSWY3DPEHPK3PXP';
        this.usuario.password='$2b$12$Ac38aHL9qZWoZwFF2ClrmOxhA1XP135vjA8x3l0kSNBcrMl79ClIq'
        this.usuario.fec_inicio=null;
        this.usuario.fec_fin=null;
        this.usuarioService.create(this.usuario).subscribe(() => {
          this.loadUsuarios();
          this.usuarioDialog = false;
        });
      }
    }

    getEmptyUsuario(): Usuario {
      return {
        nombres: '',
        apellidos: '',
        username: '',
        password: '',
        email:'',
        cod_perfil: '',
        secret_2fa:'',
        fec_inicio: new Date(),
        fec_fin: new Date(),
        activo: true,
        usu_creacion: '',
        fec_creacion: new Date(),
      };
    }

     deleteUsuarioConfirm(usuario: any) {
    this.confirmationService.confirm({
      message: `¿Estás seguro de que deseas eliminar a "${usuario.nombre}"?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí',
      rejectLabel: 'No',
      accept: () => {
        this.usuarioService.delete(usuario.id_usuario).subscribe(() => {
          this.loadUsuarios(); // recargar lista
        });
      }
    });
  }

  coberturaDialog: boolean = false;
  cobertura: any = {
    username: '',
    fec_inicio: null,
    fec_fin: null
  };



  selectedUsuario: any = null;  //aquí declaramos la variable

  openCobertura(usuario: any) {
    this.selectedUsuario = usuario;
    this.cobertura = {
      username: usuario.username,
      fec_inicio: usuario.fec_inicio ? this.parseISOToLocal(usuario.fec_inicio) : null,
      fec_fin: usuario.fec_fin ? this.parseISOToLocal(usuario.fec_fin) : null
    };
    this.coberturaDialog = true;
  }


  saveCobertura() {

    if (!this.cobertura || !this.selectedUsuario) return;

    let coberturaPayload: Usuario = {
      ...this.selectedUsuario,   // trae todos los campos obligatorios
      fec_inicio: this.cobertura.fec_inicio ? this.formatDate(this.cobertura.fec_inicio) : null,
      fec_fin: this.cobertura.fec_fin ? this.formatDate(this.cobertura.fec_fin) : null
    };

    this.usuarioService.updateCobertura(this.selectedUsuario.id_usuario, coberturaPayload).subscribe({
      next: () => {
        this.messageService.add({severity:'success', summary:'Éxito', detail:'Cobertura actualizada'});
        this.coberturaDialog = false;
        this.loadUsuarios();
      },
      error: (err) => {
        this.messageService.add({severity:'error', summary:'Error', detail:'No se pudo actualizar la cobertura'});
        console.error(err);
      }
    });
  }

  //Formatea la fecha a "YYYY-MM-DD"
  formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

   parseISOToLocal(dateStr: string): Date | null {
    if (!dateStr) return null;
    const [year, month, day] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day); // crea fecha local sin zona horaria
  }

}
