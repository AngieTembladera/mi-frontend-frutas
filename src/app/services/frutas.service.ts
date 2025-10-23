import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class FrutasService {
  private apiUrl = 'https://mi-api-frutas.onrender.com/api/frutas';

  constructor(private http: HttpClient) {}

  obtenerFrutas(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  agregarFruta(fruta: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, fruta);
  }

  actualizarFruta(id: string, fruta: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, fruta);
  }

  eliminarFruta(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
