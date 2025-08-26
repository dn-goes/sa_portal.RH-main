import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Vaga } from '../models/vaga.model';

@Injectable({
  providedIn: 'root'
})
export class VagasService {
  private apiUrl: string = 'http://localhost:3005/vagas'; // URL base da API

  constructor(private http: HttpClient) {}

  // GET - Buscar todas as vagas
  getVagas(): Observable<Vaga[]> {
    return this.http.get<Vaga[]>(this.apiUrl);
  }

  // POST - Cadastrar nova vaga
  postVaga(vaga: Vaga): Observable<Vaga> {
    // remove o id antes de enviar (json-server cria automaticamente)
    const { id, ...data } = vaga.toMap();
    return this.http.post<Vaga>(this.apiUrl, data);
  }

  // PUT - Atualizar vaga existente
  putVaga(id: number, vaga: Vaga): Observable<Vaga> {
    return this.http.put<Vaga>(`${this.apiUrl}/${id}`, vaga.toMap());
  }

  // DELETE - Remover vaga por ID
  deleteVaga(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
