import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Curriculo } from 'src/app/models/curriculo.model';
import { CurriculosService } from 'src/app/services/curriculos.service';

@Component({
  selector: 'app-curriculos',
  templateUrl: './curriculos.component.html',
  styleUrls: ['./curriculos.component.scss'],
})

//controller -> view -> model
export class CurriculosComponent implements OnInit {
  public curriculos: Curriculo[] = [];
  public curriculo: Curriculo = new Curriculo();

  constructor(private _curriculosService: CurriculosService){}

  ngOnInit(): void {
    this.listarCurriculos();
  }

  listarCurriculos(){
    this._curriculosService.getCurriculos().subscribe(
      (e) => {
        this.curriculos= e.map((curriculo) => Curriculo.fromMap(curriculo));
      }
    )
  }

  isAdmin(): boolean {
    return localStorage.getItem('isAdmin') === 'true';
  }

  onSubmit(): void {
    if (!this.curriculo.nome || !this.curriculo.email) {
      alert('Preencha todos os campos obrigatórios!');
      return;
    }
    this._curriculosService.postCurriculo(this.curriculo).subscribe({
      next: () => {
        alert('Currículo cadastrado com sucesso!');
        this.curriculo = new Curriculo();
      },
      error: () => {
        alert('Erro ao cadastrar currículo.');
      }
    });
  }
}
