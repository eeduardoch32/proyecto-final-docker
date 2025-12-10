import {Component, OnDestroy, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {environment} from '../../../../environments/environment';
import {Usuario} from '../../models/usuario.model';
import {Aplication} from '../../models/aplication.model';
import {MenuSidebar} from '../../models/menu-sidebar.model';

import {InfoService} from '../../services/info/info.service';
import {MessageTitleService} from '../../services/message-title.service';
import {Actions} from '../../enums/actions.enum';
import {Subscription} from 'rxjs';
import {StorageService} from '../../services/storage/storage.service';
import {MenuItem} from 'primeng/api';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent implements OnInit, OnDestroy {
  systemName: string = environment.SYSTEM_NAME;
  appVersion: string = '';

  menu: MenuSidebar[] = [];
  menuItems: MenuItem[] = [];

  usuario: Usuario | null = null;
  app: Aplication | null = null;

  subscription = new Subscription();

  constructor(
    private messageTitleService: MessageTitleService,
    private router: Router,
    private storageService: StorageService,
    private infoService: InfoService
  ) {}

  ngOnInit(): void {
    this.subscription = this.messageTitleService.onTitle().subscribe(obj => {
      this.systemName = obj?.top > 60 ? obj?.titulo : environment.SYSTEM_NAME;
    });

    this.usuario = this.storageService.getCurrentUsr();
    this.app = this.storageService.getApp();
    console.log('App cargada:', this.app);

    this.loadMenu();
    this.getInfoApp();
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadMenu(): void {
    this.menu = [

      {
        name: 'PROCESOS',
        icon: 'pi pi-desktop',
        permission: [Actions.PR_AU_VE, Actions.PR_ME_VE, Actions.PR_DA_VE,Actions.PR_AM_VE],
        subMenus: [
          {
            name: 'Gestión de Audios',
            permission: [Actions.PR_AU_VE],
            routerLink: ['/admin', 'procesos', 'gestion-audios']
          }

        ]
      },
      {
        name: 'MANTENIMIENTO',
        icon: 'pi pi-cog',
        permission: [Actions.MN_US_VE, Actions.MN_EN_VE,Actions.MN_CA_VE, Actions.MN_AG_VE,
        Actions.MN_ENCA_VE, Actions.MN_AU_VE ] ,
        subMenus: [

          {
            name: 'Entidades',
            permission: [Actions.MN_EN_VE],
            routerLink: ['/admin', 'mantenimiento', 'entidades']
          },

          {
            name: 'Campañas',
            permission: [Actions.MN_CA_VE],
            routerLink: ['/admin', 'mantenimiento', 'campanias']
          },

          {
            name: 'Campañas por Entidad',
            permission: [Actions.MN_ENCA_VE],
            routerLink: ['/admin', 'mantenimiento', 'campanias-entidades']
          },


          {
            name: 'Agentes',
            permission: [Actions.MN_AG_VE],
            routerLink: ['/admin', 'mantenimiento', 'agentes']
          },

          {
            name: 'Usuarios',
            permission: [Actions.MN_US_VE],
            routerLink: ['/admin', 'mantenimiento', 'usuarios']
          },
          {
            name: 'Auditorias',
            permission: [Actions.MN_AU_VE],
            routerLink: ['/admin', 'mantenimiento', 'auditorias']
          }
        ]
      }
    ];

    this.buildMenuItems();
  }

  buildMenuItems(): void {
    const acciones = this.app?.acciones || [];
    console.log('Acciones disponibles:', acciones);

    this.menuItems = this.menu
      .filter(m => (m.permission ?? []).some(p => acciones.includes(p)))
      .map(m => {
        const subItems = (m.subMenus ?? [])
          .filter(sm => (sm.permission ?? []).some(p => acciones.includes(p)))
          .map(sm => ({
            label: sm.name || '',
            icon: 'pi pi-angle-right',
            routerLink: sm.routerLink
          }));

        return {
          label: m.name || '',
          icon: m.icon,
          expanded: true,    //para expandir todos los menus
          items: subItems.length > 0 ? subItems : []
        };
      });

    // 👇 Agrega esta parte
    this.menuItems.push({
      label: 'Cerrar Sesión',
      icon: 'pi pi-sign-out',
      command: () => this.logout()
    });
    console.log('menuItems generados:', this.menuItems);
  }

  getInfoApp(): void {


    this.appVersion = this.infoService.getVersion();
/*
      this.infoService.getVersion().subscribe(data => {
      this.appVersion = data?.version
        ? data.version.concat('.').concat(environment.VERSION)
        : environment.VERSION;
    });

 */
  }

  logout(): void {
    this.storageService.logout();
  }
}
