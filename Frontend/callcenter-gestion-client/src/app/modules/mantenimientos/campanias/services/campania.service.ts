import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {Campania} from '../models/campania.model';
import {environment} from "../../../../../environments/environment";

@Injectable({
  providedIn: 'root'
})
export class CampaniaService {
  private apiUrl =  environment.API_URL +'/campanias'; // ajusta si es diferente

  constructor(private http: HttpClient) {}

  getAll(): Observable<Campania[]> {
    return this.http.get<Campania[]>(this.apiUrl);
  }

  create(campania: Campania): Observable<Campania> {
    return this.http.post<Campania>(this.apiUrl, campania);
  }

  update(id: number, campania: Campania): Observable<Campania> {
    return this.http.put<Campania>(`${this.apiUrl}/${id}`, campania);
  }

  darBaja(id: number, campania: Campania): Observable<Campania> {
    return this.http.patch<Campania>(`${this.apiUrl}/${id}`, campania);
  }


  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
