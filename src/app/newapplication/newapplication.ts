import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgFor } from '@angular/common';
import { NewApplicationServie } from '../Services/new-Application-servie';
import { Authentication } from '../Services/authentication';

@Component({
  selector: 'app-newapplication',
  imports: [ReactiveFormsModule, NgFor],
  templateUrl: './newapplication.html',
  styleUrl: './newapplication.scss',
})
export class Newapplication {
  constructor() {
    this.auth$.loggedInUserSouece.subscribe((user) => {
      this.clientID = user.userId;
    });
    this.formInitialization();
  }

  newApplicationForm!: FormGroup;
  formBuilder = inject(FormBuilder);
  clientID: any;
  newApplicant = inject(NewApplicationServie);
  auth$ = inject(Authentication);

  formInitialization() {
    this.newApplicationForm = this.formBuilder.group({
      fullName: ['', Validators.required],
      applicationStatus: ['', Validators.required],
      panCard: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      email: ['', Validators.required, Validators.email],
      phone: [''],
      address: [''],
      city: [''],
      state: [''],
      zipCode: [''],
      annualIncome: [''],
      employmentStatus: [''],
      creditScore: [''],
      assets: [''],
      dateApplied: [new Date()],
      customerId: [this.clientID],
      loans: this.formBuilder.array([]),
    });
    this.addNewLoanForm();
  }
  // Child form (loans of array)
  createLoanDetails(): FormGroup {
    return this.formBuilder.group({
      loanID: [Math.floor(1000 + Math.random() * 9000)],
      applicantID: [0], //customer or user ID
      bankName: [''],
      loanAmount: [''],
      emi: [''],
    });
  }

  get loans(): FormArray {
    return this.newApplicationForm.get('loans') as FormArray;
    // loan
    // here we are getting the loans controller from a parent form (that is newApplicationForm)
  }

  addNewLoanForm() {
    this.loans.push(this.createLoanDetails());
  }
  deleteLoanForm(index: number) {
    this.loans.removeAt(index);
  }

  saveLoanAppForm() {
    this.newApplicant.onsaveNewApplicationForm(this.newApplicationForm.value).subscribe({
      next: (res: any) => {
        if (res.result) {
          alert(res.message);
        }
      },
      error: (err) => {
        alert(err.message);
      },
    });
  }
}
