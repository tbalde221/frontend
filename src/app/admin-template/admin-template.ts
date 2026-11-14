import { Component } from '@angular/core';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-admin-template',
  standalone: false,
  styleUrl: './admin-template.css',
  templateUrl: './admin-template.html',
})
export class AdminTemplate {
  constructor(public authService: Auth) {}
  logout() {
    this.authService.logout();
  }
}
