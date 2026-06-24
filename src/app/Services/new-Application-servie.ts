import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class NewApplicationServie {
  http = inject(HttpClient);
  onsaveNewApplicationForm(payload: any) {
    return this.http.post('https://api.freeprojectapi.com/api/BankLoan/AddNewApplication', payload);
  }
}
