import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import {Audio} from "../models/audio.model";
import {environment} from "../../../../../environments/environment";


@Injectable({
  providedIn: 'root'
})
export class AudioService {
  private apiUrl = environment.API_URL + "/audios";

  constructor(private http: HttpClient) {}


  // Validar audio
  validarAudio(id_audio: number) {
    return this.http.post<any>(`${this.apiUrl}/validar/${id_audio}`, {});
  }




  anularAudio(idAudio: number): Observable<Audio> {
    return this.http.put<Audio>(`${this.apiUrl}/anular/${idAudio}`, {});
  }

  /**
   * Manejo de errores.
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    console.error('Error en la subida del archivo:', error);
    return throwError(() => new Error('Error al subir el archivo. Intenta nuevamente.'));
  }



  bandeja(filtros: any): Observable<Audio[]> {
    return this.http.post<Audio[]>(this.apiUrl+'/bandeja', filtros);
  }



  // Subida manual (1 audio + metadatos)
  subirAudio(formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/upload`, formData).pipe(
      catchError(this.handleError)
    );
  }


}

