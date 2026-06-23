import { Service } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Service()
export class Authentication {
  loggedInUserSouece = new BehaviorSubject<any>(
    JSON.parse(localStorage.getItem('userData') || 'null'),
  );

  updateUser(user: any) {
    this.loggedInUserSouece.next(user);
  }
}
