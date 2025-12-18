import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
 phoneNumber = '919691819389'; // Replace with your actual number
  defaultMessage = 'Hi, I would like to inquire about photography services at Selfie Studio.';
  
studioLocation = {
  lat: 23.0225,  // Existing latitude
  lng: 72.5714,  // Existing longitude
  address: 'Bhopal (Nariyal Khedha Square), Madhya Pradesh, India',
  latitude: 23.0225  // Adding the latitude explicitly as a separate key (optional, if needed)
};

  openWhatsApp() {
    const encodedMessage = encodeURIComponent(this.defaultMessage);
    const whatsappUrl = `https://wa.me/${this.phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  }

  openLocation() {
    const mapsUrl = `https://www.google.com/maps?q=${this.studioLocation.lat},${this.studioLocation.lng}`;
    window.open(mapsUrl, '_blank');
  }
}
