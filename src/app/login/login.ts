import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { routes } from '../app.routes';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  loginObj: any = {
    userName: '',
    password: '',
  };

  http = inject(HttpClient);
  router = inject(Router);

  login() {
    this.http
      .post('https://api.freeprojectapi.com/api/BankLoan/login', this.loginObj)
      .subscribe((res: any) => {
        this.router.navigateByUrl('dashboard');
        console.log(res);
      });
  }
}
