import { CurriculosService } from './../../services/curriculos.service';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-user-login',
  templateUrl: './user-login.component.html',
  styleUrls: ['./user-login.component.scss'],
})
export class UserLoginComponent {
  nome: string = '';
  email: string = '';
  senha: string = '';
  chave: string = '';
  erro: string = '';

  constructor(private router: Router) {}

  login() {
    if (!this.nome.trim() || !this.email.trim() || !this.senha.trim()) {
      this.erro = 'Preencha todos os campos obrigatórios!';
      return;
    }
    localStorage.setItem('isUser', 'true');
    localStorage.setItem('userEmail', this.email);
    localStorage.setItem('userName', this.nome);
    this.router.navigate(['/curriculos']);
  }
}
