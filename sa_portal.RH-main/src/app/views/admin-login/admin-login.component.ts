import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-login',
  templateUrl: './admin-login.component.html',
  styleUrls: ['./admin-login.component.scss'],
  standalone: true,
  imports: [FormsModule, CommonModule]
})
export class AdminLoginComponent {
  chave: string = '';
  erro: string = '';
  private chaveCorreta = 'adm123';

  constructor(private router: Router) {}

  login() {
    if (this.chave === this.chaveCorreta) {
      localStorage.setItem('isAdmin', 'true');
      this.router.navigate(['/painel-curriculos']);
    } else {
      this.erro = 'Chave de acesso incorreta!';
    }
  }
}
