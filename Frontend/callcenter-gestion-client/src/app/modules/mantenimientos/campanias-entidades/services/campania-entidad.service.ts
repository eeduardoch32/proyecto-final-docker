import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {CampaniaEntidad} from "../models/campania-entidad.model";
import {Entidad} from "../../entidades/models/entidad.model";
import {environment} from "../../../../../environments/environment";


@Injectable({
  providedIn: 'root'
})
export class CampaniaEntidadService {
  private apiUrl = environment.API_URL + '/campanias-entidades'; // ajusta si es diferente

  constructor(private http: HttpClient) {}

  getAll(): Observable<CampaniaEntidad[]> {
    return this.http.get<CampaniaEntidad[]>(this.apiUrl);
  }

  create(rel: CampaniaEntidad): Observable<CampaniaEntidad> {
    return this.http.post<CampaniaEntidad>(this.apiUrl , rel);
  }

  update(id_entidad: number, id_campania: number, rel: CampaniaEntidad): Observable<CampaniaEntidad> {
    return this.http.put<CampaniaEntidad>(`${this.apiUrl}/${id_entidad}/${id_campania}`, rel);
  }

  darBaja(id_entidad: number,id_campania: number, campEnt: CampaniaEntidad): Observable<Entidad> {
    return this.http.patch<Entidad>(`${this.apiUrl}/${id_entidad}/${id_campania}`, campEnt);
  }

  delete(id_entidad: number, id_campania: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id_entidad}/${id_campania}`);
  }


}
