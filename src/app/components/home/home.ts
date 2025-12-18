import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
 phoneNumber = '919691819389'; // Replace with your WhatsApp number
  defaultMessage = 'Hi, I would like to inquire about photography services at Selfie Studio.';

  decorativeBoxes = [1, 2, 3, 4];

  constructor(private router: Router) {}

  navigateToGallery() {
    this.router.navigate(['/gallery']);
  }

  openWhatsApp() {
    const encodedMessage = encodeURIComponent(this.defaultMessage);
    const whatsappUrl = `https://wa.me/${this.phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  }
}
