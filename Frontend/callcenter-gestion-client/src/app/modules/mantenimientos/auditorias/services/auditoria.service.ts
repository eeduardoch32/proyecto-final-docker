import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Auditoria} from '../models/auditoria.model';
import {environment} from "../../../../../environments/environment";


@Injectable({
  providedIn: 'root'
})
export class AuditoriaService {
  private apiUrl = environment.API_URL +'/auditorias';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Auditoria[]> {
    return this.http.get<Auditoria[]>(this.apiUrl);
  }

  exportarCSV() {
    return this.http.get(`${this.apiUrl}/exportar-csv`, {
      responseType: 'blob' // 👈 necesario para descargar archivos
    });
  }

}
