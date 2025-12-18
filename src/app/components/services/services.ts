import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
interface Service {
  icon: string;
  title: string;
  desc: string;
   imageUrl: string; // Add imageUrl
}
@Component({
  selector: 'app-services',
  imports: [CommonModule],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
  phoneNumber = '919691819389';
  defaultMessage = 'Hi, I would like to get a quote for your photography services.';

services: Service[] = [
  { 
    icon: '📸', 
    title: 'Portrait Photography', 
    desc: 'Professional studio portraits that capture your personality', 
    imageUrl: 'assets/images/handshot.JPG' 
  },
  { 
    icon: '💑', 
    title: 'Wedding Photography', 
    desc: 'Capture every special moment of your big day', 
    imageUrl: 'assets/images/couple.JPG' 
  },
  { 
    icon: '🎉', 
    title: 'Event Coverage', 
    desc: 'Complete coverage of birthdays, parties & celebrations', 
    imageUrl: 'assets/images/barat.JPG' 
  },
  { 
    icon: '🎥', 
    title: 'Video Production', 
    desc: 'Cinematic videos and reels for social media', 
    imageUrl: 'assets/images/prewed.JPG' 
  }
];


  openWhatsApp() {
    const encodedMessage = encodeURIComponent(this.defaultMessage);
    const whatsappUrl = `https://wa.me/${this.phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  }
}
