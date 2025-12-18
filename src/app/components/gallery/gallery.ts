import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
interface Photo {
  id: number;
  category: string;
  title: string;
  color: string;
  image?: string;
  imageUrl?:string
}
interface Video {
  id: number;
  title: string;
  instagramUrl: string;
  embedUrl?: SafeResourceUrl;
  thumbnail?: string;
}
@Component({
  selector: 'app-gallery',
  imports: [CommonModule],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class Gallery {
selectedImage: Photo | null = null;
  videos: Video[] = [
    {
      id: 1,
      title: 'Wedding Highlights',
      instagramUrl: 'https://www.instagram.com/reel/DSFqClikZ6H/?igsh=MWsyYmJwZjUybzE3Mw==/',
      thumbnail: 'assets/images/video-thumb1.jpg'
    },
    {
      id: 2,
      title: 'Behind the Scenes',
      instagramUrl: 'https://www.instagram.com/reel/DNsi-4V4j6c/?igsh=OGZnNDN5b2wxbWs1/',
      thumbnail: 'assets/images/video-thumb2.jpg'
    }
  ];

  selectedVideo: Video | null = null;


galleryPhotos: Photo[] = [
  { id: 1, category: 'wedding', title: 'Wedding Bliss', color: '#ff6b9d', imageUrl: 'assets/images/decorative-image1.JPG' }, // lowercase .jpg
  { id: 2, category: 'portrait', title: 'Engagement', color: '#c44569', imageUrl: 'assets/images/decorative-image2.JPG'}, // uppercase .JPG
  { id: 3, category: 'event', title: 'Reception', color: '#f8b500', imageUrl: 'assets/images/decorative-image3.JPG' },
  { id: 4, category: 'wedding', title: 'Barat', color: '#ee5a6f', imageUrl: 'assets/images/decorative-image4.JPG'},
  { id: 5, category: 'portrait', title: 'Couple Moments', color: '#4a69bd', imageUrl: 'assets/images/decorative-image5.JPG' },
  { id: 6, category: 'event', title: 'Asthetic', color: '#0abde3', imageUrl: 'assets/images/decorative-image6.JPG'},
  { id: 7, category: 'wedding', title: 'Haldi Mehandi Event', color: '#fd79a8', imageUrl: 'assets/images/decorative-image7.JPG' },
  { id: 8, category: 'portrait', title: 'Traditional', color: '#6c5ce7', imageUrl: 'assets/images/decorative-image8.JPG' },

];

assets: any;
images: any;
decorative: any;
 constructor(private sanitizer: DomSanitizer) {}
openImage(photo: Photo) {
  console.log('Opening image:', photo.imageUrl);
  this.selectedImage = photo;
}
  closeImage() {
    this.selectedImage = null;
  }
   openVideo(video: Video) {
    // Convert Instagram URL to embed URL
    const reelId = this.extractReelId(video.instagramUrl);
    if (reelId) {
      const embedUrl = `https://www.instagram.com/reel/${reelId}/embed`;
      video.embedUrl = this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl);
      this.selectedVideo = video;
    }
  }

  closeVideo() {
    this.selectedVideo = null;
  }

  extractReelId(url: string): string | null {
    const match = url.match(/\/reel\/([^\/\?]+)/);
    return match ? match[1] : null;
  }

  openInstagramInNewTab(url: string) {
    window.open(url, '_blank');
  }
}
