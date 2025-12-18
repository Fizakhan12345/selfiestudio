import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
    constructor(private router: Router) {}
navigateToGallery() {
    this.router.navigate(['/gallery']);
  }
  navigateToHome() {
    this.router.navigate(['/']);
  }
    navigateToservices() {
    this.router.navigate(['/services']);
  }
      navigateToContact() {
    this.router.navigate(['/contact']);
  }
}
