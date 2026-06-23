import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet, RouterLinkActive, RouterLink, Router } from '@angular/router';
import { Authentication } from './Services/authentication';
RouterLinkActive;

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  protected readonly title = signal('rolebased');
  loggedinUserData: any;
  router = inject(Router);

  constructor(private _auth: Authentication) {}
  ngOnInit(): void {
    this._auth.loggedInUserSouece.subscribe((user) => {
      this.loggedinUserData = user;
    });
  }

  onLogout() {
    localStorage.removeItem('userData');
    this.loggedinUserData = null;
    this.router.navigateByUrl('register');
  }
}
