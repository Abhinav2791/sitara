import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';

interface GalleryImage {
  src: string;
  alt: string;
  category: string;
  label: string;
}

@Component({
  selector: 'app-gallery-page',
  templateUrl: './gallery-page.component.html',
  styleUrls: ['./gallery-page.component.scss'],
})
export class GalleryPageComponent {
  activeCategory = 'all';
  lightboxOpen = false;
  lightboxIndex = 0;

  categories = [
    { id: 'all',      label: 'All' },
    { id: 'exterior', label: 'Exterior' },
    { id: 'interior', label: 'Interior' },
    { id: 'ambience', label: 'Ambience' },
    { id: 'food',     label: 'Food' },
    { id: 'desserts', label: 'Desserts' },
  ];

  allImages: GalleryImage[] = [
    { src: 'assets/sitara/interior/interior.jpg',       alt: 'Sitara grand dining hall with vaulted ceiling and chandeliers', category: 'interior', label: 'Grand Dining Hall' },
    { src: 'assets/sitara/interior/dining-hall.jpg',    alt: 'Sitara fine dining table arrangements and ambient booths', category: 'interior', label: 'Fine Dining Ambience' },
    { src: 'assets/sitara/exterior/exterior-night.jpg', alt: 'Sitara Restaurant exterior illuminated with fairy lights at night', category: 'exterior', label: 'Illuminated Facade' },
    { src: 'assets/sitara/exterior/exterior-day.jpg',   alt: 'Sitara daylight entrance and bougainvillea garden', category: 'exterior', label: 'Daylight Entrance' },
    { src: 'assets/sitara/ambience/outdoor.jpg',        alt: 'Outdoor garden seating area under pergola', category: 'ambience', label: 'Outdoor Garden' },
    { src: 'assets/sitara/food/biryani.jpg',            alt: 'Royal Mughlai Chicken Biryani in authentic handi', category: 'food', label: 'Mughlai Chicken Biryani' },
    { src: 'assets/sitara/food/starters.jpg',           alt: 'Crispy Baby Corn and Hong Kong Chicken appetizers', category: 'food', label: 'Signature Starters' },
    { src: 'assets/sitara/food/curry.jpg',              alt: 'Rich Kadai Veg Curry in iron kadai', category: 'food', label: 'Kadai Veg Curry' },
    { src: 'assets/sitara/food/apollo-fish.jpg',         alt: 'Crispy Apollo Fish Fry Andhra style', category: 'food', label: 'Apollo Fish Fry' },
    { src: 'assets/sitara/food/desserts.jpg',            alt: 'Assorted royal desserts selection', category: 'desserts', label: 'Desserts Selection' },
  ];

  constructor(public router: Router) {}

  get filteredImages(): GalleryImage[] {
    if (this.activeCategory === 'all') return this.allImages;
    return this.allImages.filter(i => i.category === this.activeCategory);
  }

  openLightbox(index: number): void {
    this.lightboxIndex = index;
    this.lightboxOpen = true;
  }

  closeLightbox(): void { this.lightboxOpen = false; }
  next(): void { this.lightboxIndex = (this.lightboxIndex + 1) % this.filteredImages.length; }
  prev(): void { this.lightboxIndex = (this.lightboxIndex - 1 + this.filteredImages.length) % this.filteredImages.length; }

  @HostListener('window:keydown', ['$event'])
  onKey(e: KeyboardEvent): void {
    if (e.key === 'Escape')      this.closeLightbox();
    if (e.key === 'ArrowRight')  this.next();
    if (e.key === 'ArrowLeft')   this.prev();
  }
}
