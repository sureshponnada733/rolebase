import { NgClass } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registration',
  imports: [FormsModule, NgClass],
  templateUrl: './registration.html',
  styleUrl: './registration.scss',
})
export class Registration {
  newRegistrationObj = {
    userName: '',
    emailId: '',
    fullName: '',
    password: '',
  };
  confirmPassword: string = '';

  http = inject(HttpClient);
  router = inject(Router);
  role: string = '';

  getRole(role: string) {
    this.role = role;
  }

  register() {
    switch (this.role) {
      case 'Banker':
        // Banker API
        console.log(this.newRegistrationObj);
        this.http
          .post(
            'https://api.freeprojectapi.com/api/BankLoan/RegisterAsBankUser',
            this.newRegistrationObj,
          )
          .subscribe({
            next: (res: any) => {
              if (res.result) {
                alert('Registration successful');
                this.router.navigate(['dashboard']);
              } else {
                alert(res.message);
              }
            },
            error: (err) => console.log(err),
          });
        break;
      case 'Customer':
        //customer API
        console.log(this.newRegistrationObj);
        this.http
          .post(
            'https://api.freeprojectapi.com/api/BankLoan/RegisterCustomer',
            this.newRegistrationObj,
          )
          .subscribe({
            next: (res: any) => {
              if (res.result) {
                alert('Registration successful');
                this.router.navigate(['dashboard']);
              } else {
                alert(res.message);
              }
            },
            error: (err) => console.log(err),
          });
        break;
    }
  }
}
