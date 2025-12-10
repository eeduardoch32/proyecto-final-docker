import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {Entidad} from "../models/entidad.model";
import {Campania} from "../../campanias/models/campania.model";
import {environment} from "../../../../../environments/environment";


@Injectable({
  providedIn: 'root'
})
export class EntidadService {
  private apiUrl = environment.API_URL + '/entidades'; // ajusta si es diferente

  constructor(private http: HttpClient) {}

  getAll(): Observable<Entidad[]> {
    return this.http.get<Entidad[]>(this.apiUrl);
  }

  create(entidad: Entidad): Observable<Entidad> {
    return this.http.post<Entidad>(this.apiUrl, entidad);
  }

  update(id: number, entidad: Entidad): Observable<Entidad> {
    return this.http.put<Entidad>(`${this.apiUrl}/${id}`, entidad);
  }

  darBaja(id: number, entidad: Entidad): Observable<Entidad> {
    return this.http.patch<Entidad>(`${this.apiUrl}/${id}`, entidad);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
