import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import  {Usuario} from '../../models/usuario.model';
import { Router } from '@angular/router';
import {environment} from "../../../environments/environment";

@Injectable({
  providedIn: 'root'
})
export class AuthService {

   private readonly VALID_USER = 'admin';
  private readonly VALID_PASS = '1234';
  private readonly SECRET_2FA = 'JBSWY3DPEHPK3PXP'; // clave que escaneaste en el QR

  /*
  private readonly VALID_USER = 'admin';
  private readonly VALID_PASS = '1234';
  private loggedIn = false;
  */

  private apiUrl =   environment.API_URL + "/auth";

  constructor(private http: HttpClient,
    private router: Router
  ) {}


    login(usuario: Usuario): Observable<any> {
    return this.http.post(this.apiUrl+'/login', usuario);
  }




verificarCodigo2FA(username: string, codigo: string): Observable<any> {
  return this.http.post(this.apiUrl + '/verificar-2fa', { username, codigo });
}



/*
  login(username: string, password: string): boolean {
    if (username === this.VALID_USER && password === this.VALID_PASS) {
      this.loggedIn = true;
      localStorage.setItem('loggedIn', 'true');
      return true;
    }
    return false;
  }
    */



  isAuthenticated(): boolean {
    return localStorage.getItem('loggedIn') === 'true';
  }


  logout(): void {
  localStorage.removeItem('access_token');
  this.router.navigate(['/login']);
}
}
