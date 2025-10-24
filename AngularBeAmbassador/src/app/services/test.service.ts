import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { v4 as uuidv4 } from 'uuid'; //importamos una librería que autogenera el GUID

@Injectable({
  providedIn: 'root'
})
export class TestService {

  private apiUrl: string = 'https://api.be-ambassador.com/api/developers/test';
  private appKey = '73e162fb-0d71-4225-b039-9baa8a0308e4';
  

  constructor(private http: HttpClient) { }

  /**
   * Recibe un JSON y lo envía a la API
   * @param data el objeto JSON recibido
   * @returns el JSON de respuesta del servidor
   */
  ServiceRequest(data: any): Observable<any> {

    const apiKey = uuidv4(); 

    //Creamos las cabeceras que pasaran los parametros appKey y apiKey
    const headers = new HttpHeaders({
      "ApiKey": apiKey,
      "AppKey": this.appKey,
      'Content-Type': 'application/json'
    });

    //Ahora enviamos la petición a la API con los headers de antes incluídos para el parámetro de options de http.post
    return this.http.post(this.apiUrl, data, { headers });
  }
}
