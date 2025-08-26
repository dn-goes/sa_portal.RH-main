import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  get isAdmin(): boolean {
    return localStorage.getItem('isAdmin') === 'true';
  }
  get isUser(): boolean {
    return localStorage.getItem('isUser') === 'true';
  }
  logout() {
    localStorage.removeItem('isAdmin');
    localStorage.removeItem('isUser');
    window.location.href = '/';
  }
}
