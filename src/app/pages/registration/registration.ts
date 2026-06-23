import { NgClass } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { App } from '../../app';
import { Authentication } from '../../Services/authentication';

@Component({
  selector: 'app-registration',
  imports: [FormsModule, NgClass],
  templateUrl: './registration.html',
  styleUrl: './registration.scss',
})
export class Registration {
  constructor(private _auth: Authentication) {}
  newRegistrationObj = {
    userName: '',
    emailId: '',
    fullName: '',
    password: '',
  };
  confirmPassword: string = '';

  loginObj: any = {
    userName: '',
    password: '',
  };

  http = inject(HttpClient);
  router = inject(Router);
  role: string = '';
  isLoginFormVisable = signal(false);
  isPasswordVisable = signal(false);

  getRole(role: string) {
    this.role = role;
  }

  passwordShowToggle() {
    this.isPasswordVisable.set(!this.isPasswordVisable());
  }

  toogleForm() {
    // debugger;
    this.isLoginFormVisable.set(!this.isLoginFormVisable());
  }

  getApiAsPerRole() {
    return this.role == 'Banker'
      ? 'https://api.freeprojectapi.com/api/BankLoan/RegisterAsBankUser'
      : 'https://api.freeprojectapi.com/api/BankLoan/RegisterCustomer';
  }

  onLogin() {
    this.http
      .post('https://api.freeprojectapi.com/api/BankLoan/login', this.loginObj)
      .subscribe((res: any) => {
        // if(res.result){}
        localStorage.setItem('userData', JSON.stringify(res.data));
        // this.appcomponent.loggedinUserData = res.data;
        this._auth.updateUser(res.data);
        this.router.navigateByUrl('dashboard');
        console.log(res);
      });
  }

  register() {
    const url = this.getApiAsPerRole();
    console.log(this.newRegistrationObj);
    this.http.post(url, this.newRegistrationObj).subscribe({
      next: (res: any) => {
        if (res.result) {
          alert(res.message);
          this.router.navigate(['dashboard']);
        } else {
          alert(res.message);
        }
      },
      error: (err) => console.log(err),
    });
  }
}
