import { Injectable } from '@angular/core';
import {Cuenta} from "../../models/cuenta.model";
import {Observable, Subject} from "rxjs";
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../environments/environment";
import {map, pluck} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class InfoService {
  emitter: Subject<Cuenta>;

  constructor(
    private http: HttpClient
  ) {
    this.emitter = new Subject();
  }

  getEmitter(): Observable<Cuenta> {
    return this.emitter.asObservable();
  }

  getVersion():string {
    return "0.0.1";
  }
/*
  getVersion(): Observable<any> {
    return this.http.get(`${environment.API_URL}/info/version`).pipe(
      pluck('data'),
      map( (res: any) => {
        return res;
      })
    );
  }

 */

	getProfile(): Observable<any> {
		return this.http.get(`${environment.API_URL}/info/profile`).pipe(
			pluck('data'),
			map((res: any) => {
				return res;
			})
		);
	}
}
