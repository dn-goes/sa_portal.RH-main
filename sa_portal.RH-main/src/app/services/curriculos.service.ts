import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Curriculo } from '../models/curriculo.model';

@Injectable({
  providedIn: 'root',
})
export class CurriculosService {
  private apiUrl = 'http://localhost:3005/curriculos'; // ajuste para seu json-server

  constructor(private http: HttpClient) {}

  // GET - lista todos os currículos
  getCurriculos(): Observable<Curriculo[]> {
    return this.http.get<Curriculo[]>(this.apiUrl);
  }

  // POST - adiciona um novo currículo
  postCurriculo(curriculo: Curriculo): Observable<Curriculo> {
    // remove o id antes de enviar (json-server cria automaticamente)
    const { id, ...data } = curriculo.toMap();
    return this.http.post<Curriculo>(this.apiUrl, data);
  }

  // PUT - atualiza um currículo existente
  putCurriculo(id: number, curriculo: Curriculo): Observable<Curriculo> {
    return this.http.put<Curriculo>(`${this.apiUrl}/${id}`, curriculo.toMap());
  }

  // DELETE - remove um currículo
  deleteCurriculo(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
