// hecho por Luis Andres Villamarin Peña

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Equipo } from '../models/equipo';

@Injectable({
  providedIn: 'root'
})
export class EquipoService {

  private apiUrl = 'http://localhost:3000/equipos';

  constructor(private http: HttpClient) { }

  obtenerEquipos(): Observable<Equipo[]> {
    return this.http.get<Equipo[]>(this.apiUrl);
  }

  obtenerEquipo(codigo: string): Observable<Equipo> {
    return this.http.get<Equipo>(`${this.apiUrl}/${codigo}`);
  }

  agregarEquipo(equipo: Equipo): Observable<any> {
    return this.http.post(this.apiUrl, equipo);
  }

  actualizarEstado(codigo: string, datos: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${codigo}`, datos);
  }

}