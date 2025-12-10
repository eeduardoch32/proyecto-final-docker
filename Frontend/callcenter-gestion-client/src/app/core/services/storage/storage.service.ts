import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { Usuario } from '../../models/usuario.model';
import { Aplication } from '../../models/aplication.model';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  constructor(private router: Router) {}

  private USR_KEY = 'usuario';
  private APP_KEY = 'app';

  // Guardar usuario
  setCurrentUsr(usuario: Usuario): void {
    localStorage.setItem(this.USR_KEY, JSON.stringify(usuario));
  }

  // Obtener usuario
  getCurrentUsr(): Usuario | null {
    const usrStr = localStorage.getItem(this.USR_KEY);
    return usrStr ? JSON.parse(usrStr) : null;
  }

  // Guardar aplicación
  setApp(app: Aplication): void {
    localStorage.setItem(this.APP_KEY, JSON.stringify(app));
  }

  // Obtener aplicación
  getApp(): Aplication | null {
    const appStr = localStorage.getItem(this.APP_KEY);
    return appStr ? JSON.parse(appStr) : null;
  }

  // Eliminar todo y redirigir
  logout(): void {
    localStorage.removeItem(this.USR_KEY);
    localStorage.removeItem(this.APP_KEY);
    window.location.href = environment.URL_LOGOUT_PRINCIPAL;
  }
}
