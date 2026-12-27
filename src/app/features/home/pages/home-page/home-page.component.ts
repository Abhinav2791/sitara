import {
  Component, OnInit, OnDestroy, AfterViewInit,
  HostListener, NgZone
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MenuItem, MENU_CATEGORIES } from '../../../../shared/models/menu-item.model';
import { MenuService } from '../../../../core/services/menu.service';
import { ReservationService } from '../../../../core/services/reservation.service';
import { SITARA_CONFIG } from '../../../../core/config/sitara.config';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.scss'],
})
export class HomePageComponent implements OnInit, AfterViewInit, OnDestroy {

  config = SITARA_CONFIG;
  currentYear = new Date().getFullYear();
  navScrolled = false;
  mobileMenuOpen = false;
  activeSection = 'home';
  backToTopVisible = false;

  // Signature dishes & category filter
  signatureDishes: MenuItem[] = [];
  selectedDishCategory: string = 'all';
  selectedDish: MenuItem | null = null;

  // Ambience Spaces Interactive Tour
  activeAmbienceTab = 'grand-hall';
  ambienceSpaces = [
    {
      id: 'grand-hall',
      title: 'Grand Crystal Dining Hall',
      tagline: 'Sculpted Vaulted Ceilings & Regal Chandeliers',
      description: 'Step beneath glowing Austrian crystal chandeliers and vaulted golden arches. Designed for unforgettable family feasts, milestone celebrations, and connoisseurs of authentic fine dining.',
      capacity: '120 Seats',
      vibe: 'Regal & Majestic',
      image: 'assets/sitara/interior/interior.jpg'
    },
    {
      id: 'family-booths',
      title: 'Private Family Cabana Booths',
      tagline: 'Quiet Luxury & Personalized Table Service',
      description: 'Spacious cushioned high-back booths offering gentle acoustic privacy for families. Enjoy uninterrupted conversations while our master chefs craft your feast fresh to order.',
      capacity: '4 to 8 Guests / Booth',
      vibe: 'Intimate & Warm',
      image: 'assets/sitara/interior/dining-hall.jpg'
    },
    {
      id: 'garden-terrace',
      title: 'Open-Air Garden Pergola',
      tagline: 'Under the Stars with Lush Greenery',
      description: 'Breathe in the evening breeze in our tranquil outdoor pavilion. Ideal for breezy evening dinners, tea gatherings, and casual celebrations with loved ones.',
      capacity: '45 Seats',
      vibe: 'Breezy & Relaxed',
      image: 'assets/sitara/ambience/outdoor.jpg'
    },
    {
      id: 'illuminated-facade',
      title: 'The Iconic Night Facade',
      tagline: 'Rajahmundry’s Premier Culinary Landmark',
      description: 'Standing proudly on JN Road with dedicated valet arrival and illuminated architectural arches that welcome you into a world of royal culinary artistry.',
      capacity: 'Dedicated Valet Parking',
      vibe: 'Grand Landmark',
      image: 'assets/sitara/exterior/exterior-night.jpg'
    }
  ];

  // Verified Patron Reviews
  curatedReviews = [
    {
      name: 'Dr. Rajesh Varma',
      role: 'Local Patron • Rajahmundry',
      rating: 5,
      date: 'Visited recently',
      comment: 'The Mughlai Chicken Biryani and Apollo Fish here are unmatched in the entire Godavari region. The vaulted chandeliers and royal ambience make every dinner feel like a royal banquet.',
      avatarInitials: 'RV'
    },
    {
      name: 'Priya & Kameswara Rao',
      role: 'Family Celebration',
      rating: 5,
      date: 'Family Dinner',
      comment: 'Celebrated our silver anniversary in their private family booth. The warmth of the hospitality, flawless service, and melt-in-mouth kebabs made the evening truly unforgettable.',
      avatarInitials: 'PK'
    },
    {
      name: 'Srinivas G.',
      role: 'Food Enthusiast',
      rating: 5,
      date: 'Weekend Dining',
      comment: 'From the crisp baby corn starters to the royal Dilkush Biryani, every single dish is prepared with top-tier hygiene and rich aroma. Dedicated valet parking is a big plus on JN Road!',
      avatarInitials: 'SG'
    },
    {
      name: 'Ananya Sharma',
      role: 'Corporate Dinner',
      rating: 5,
      date: 'Dinner with Colleagues',
      comment: 'Exceptional multi-cuisine spread! The Chinese starters were wok-tossed to perfection and the Tandoori breads were feather-soft. Hands-down the best fine dining destination in Rajamahendravaram.',
      avatarInitials: 'AS'
    }
  ];

  // Reservation
  reservationForm!: FormGroup;
  reservationState: 'idle' | 'submitting' | 'success' | 'error' = 'idle';
  reservationMessage = '';
  minDate = '';

  // Quick Hero Booking parameters
  quickDate = '';
  quickTime = '19:30';
  quickGuests = 2;

  // Hero view perspective
  heroView: 'interior' | 'exterior' = 'interior';

  setHeroView(view: 'interior' | 'exterior'): void {
    this.heroView = view;
  }

  setAmbienceTab(tabId: string): void {
    this.activeAmbienceTab = tabId;
  }

  get currentAmbience() {
    return this.ambienceSpaces.find(s => s.id === this.activeAmbienceTab) || this.ambienceSpaces[0];
  }

  setDishCategory(cat: string): void {
    this.selectedDishCategory = cat;
    setTimeout(() => {
      document.querySelectorAll('.signature__grid .dish-card').forEach(el => el.classList.add('reveal-visible'));
      this.reObserveElements();
    }, 50);
  }

  get filteredSignatureDishes(): MenuItem[] {
    if (this.selectedDishCategory === 'all') {
      return this.signatureDishes;
    }
    if (this.selectedDishCategory === 'biryani') {
      return this.signatureDishes.filter(d => d.category === 'biryani');
    }
    if (this.selectedDishCategory === 'starters') {
      return this.signatureDishes.filter(d => d.category.includes('starters') || d.category === 'tandoori');
    }
    if (this.selectedDishCategory === 'curry') {
      return this.signatureDishes.filter(d => d.category === 'main-course');
    }
    if (this.selectedDishCategory === 'veg') {
      return this.signatureDishes.filter(d => d.dietary === 'veg');
    }
    if (this.selectedDishCategory === 'nonveg') {
      return this.signatureDishes.filter(d => d.dietary === 'non-veg');
    }
    return this.signatureDishes;
  }

  setGuestCount(count: number): void {
    this.reservationForm.patchValue({ guests: count });
  }

  setTimeSlot(time: string): void {
    this.reservationForm.patchValue({ time });
  }

  setOccasion(occasion: string): void {
    this.reservationForm.patchValue({ occasion });
  }

  applyQuickBooking(dateVal?: string, timeVal?: string, guestsVal?: any): void {
    const d = dateVal || this.quickDate;
    const t = timeVal || this.quickTime;
    const g = Number(guestsVal) || this.quickGuests || 2;

    if (d) {
      this.reservationForm.patchValue({ date: d });
    }
    if (t) {
      this.reservationForm.patchValue({ time: t });
    }
    if (g) {
      this.reservationForm.patchValue({ guests: g });
    }
    this.scrollTo('reservation');
  }

  // Gallery
  galleryImages = [
    { src: 'assets/sitara/interior/interior.jpg',       alt: 'Grand dining hall with vaulted ceiling and chandeliers', category: 'interior', label: 'Grand Dining Hall' },
    { src: 'assets/sitara/interior/dining-hall.jpg',    alt: 'Fine dining seating and family booths with warm ambient lighting', category: 'interior', label: 'Fine Dining Ambience' },
    { src: 'assets/sitara/exterior/exterior-night.jpg', alt: 'Sitara Restaurant exterior illuminated at night', category: 'exterior', label: 'Illuminated Facade' },
    { src: 'assets/sitara/exterior/exterior-day.jpg',   alt: 'Daylight entrance and bougainvillea gardens', category: 'exterior', label: 'Daylight Entrance' },
    { src: 'assets/sitara/ambience/outdoor.jpg',        alt: 'Garden terrace & pergola seating', category: 'ambience', label: 'Garden Dining' },
    { src: 'assets/sitara/food/biryani.jpg',            alt: 'Royal Mughlai Chicken Biryani', category: 'food', label: 'Mughlai Biryani' },
    { src: 'assets/sitara/food/starters.jpg',           alt: 'Crispy Baby Corn & Hong Kong Starters', category: 'food', label: 'Signature Starters' },
    { src: 'assets/sitara/food/curry.jpg',              alt: 'Rich Kadai Veg Curry', category: 'food', label: 'Kadai Curry' },
    { src: 'assets/sitara/food/apollo-fish.jpg',         alt: 'Special Apollo Fish Fry', category: 'food', label: 'Apollo Fish' },
    { src: 'assets/sitara/food/desserts.jpg',            alt: 'Assorted Gourmet Desserts', category: 'desserts', label: 'Desserts' },
  ];
  lightboxOpen = false;
  lightboxIndex = 0;

  // Navigation links
  navLinks = [
    { label: 'Home',             href: '#home' },
    { label: 'Our Story',        href: '#story' },
    { label: 'Menu',             href: '/menu' },
    { label: 'Signature Dishes', href: '#signature' },
    { label: 'Experience',       href: '#experience' },
    { label: 'Gallery',          href: '#gallery' },
    { label: 'Contact',          href: '#contact' },
  ];

  // Immersive restaurant walk-through state (updated directly outside NgZone for 60 FPS)
  private heroBgEl: HTMLElement | null = null;
  private heroContentEl: HTMLElement | null = null;
  private onScrollBound = () => this.handleParallaxScroll();
  private rafPending = false;

  // Sections for scroll spy
  private sectionIds = ['home', 'story', 'signature', 'experience', 'reviews', 'reservation', 'contact'];
  private observers: IntersectionObserver[] = [];
  private revealObserver?: IntersectionObserver;

  constructor(
    private fb: FormBuilder,
    private menuService: MenuService,
    private reservationService: ReservationService,
    public router: Router,
    private ngZone: NgZone,
  ) {}

  ngOnInit(): void {
    this.menuService.getSignatureDishes().subscribe(d => {
      this.signatureDishes = d;
      setTimeout(() => this.reObserveElements(), 100);
    });
    this.buildForm();

    const today = new Date();
    this.minDate = today.toISOString().split('T')[0];
    this.quickDate = this.minDate;
  }

  ngAfterViewInit(): void {
    this.setupScrollSpy();
    this.setupRevealObserver();

    this.heroBgEl = document.querySelector('.hero__bg-img--interior');
    this.heroContentEl = document.querySelector('.hero__content');

    if (typeof window !== 'undefined') {
      this.ngZone.runOutsideAngular(() => {
        window.addEventListener('scroll', this.onScrollBound, { passive: true });
      });
    }

    // Fallback: Ensure all elements in initial viewport or within 1.5s are revealed
    setTimeout(() => {
      this.revealInitialViewport();
    }, 800);
    setTimeout(() => {
      this.revealInitialViewport();
    }, 2000);
  }

  private buildForm(): void {
    this.reservationForm = this.fb.group({
      name:            ['', [Validators.required, Validators.minLength(2)]],
      phone:           ['', [Validators.required, Validators.pattern(/^[+\d\s()-]{7,15}$/)]],
      email:           ['', [Validators.email]],
      date:            ['', [Validators.required]],
      time:            ['', [Validators.required]],
      guests:          [2,  [Validators.required, Validators.min(1), Validators.max(20)]],
      occasion:        [''],
      specialRequests: [''],
    });
  }

  private setupScrollSpy(): void {
    this.sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        entries => {
          if (entries[0].isIntersecting) this.activeSection = id;
        },
        { threshold: 0.3 }
      );
      obs.observe(el);
      this.observers.push(obs);
    });
  }

  private setupRevealObserver(): void {
    if (typeof IntersectionObserver === 'undefined') {
      document.querySelectorAll('.reveal-hidden').forEach(el => el.classList.add('reveal-visible'));
      return;
    }

    this.revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            this.revealObserver?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '100px 0px 100px 0px' }
    );

    this.reObserveElements();
  }

  private reObserveElements(): void {
    document.querySelectorAll('.reveal-hidden:not(.reveal-visible)').forEach(el => {
      this.revealObserver?.observe(el);
    });
  }

  private revealInitialViewport(): void {
    const windowH = window.innerHeight || 800;
    document.querySelectorAll('.reveal-hidden:not(.reveal-visible)').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < windowH + 150) {
        el.classList.add('reveal-visible');
        this.revealObserver?.unobserve(el);
      }
    });
  }

  private handleParallaxScroll(): void {
    if (this.rafPending) return;
    this.rafPending = true;
    requestAnimationFrame(() => {
      const y = window.scrollY || 0;
      const shouldShowTop = y > 500;
      if (shouldShowTop !== this.backToTopVisible) {
        this.ngZone.run(() => {
          this.backToTopVisible = shouldShowTop;
        });
      }

      const vh = window.innerHeight || 800;
      if (y <= vh * 1.15) {
        const p = Math.min(Math.max(y / vh, 0), 1);
        if (this.heroBgEl) {
          this.heroBgEl.style.transform = `scale(${(1 + p * 0.12).toFixed(4)}) translate3d(0, ${(p * 56).toFixed(1)}px, 0)`;
        }
        if (this.heroContentEl) {
          this.heroContentEl.style.transform = `translate3d(0, ${(p * 28).toFixed(1)}px, 0)`;
          this.heroContentEl.style.opacity = `${Math.max(0.25, 1 - p * 0.5).toFixed(3)}`;
        }
      }
      this.rafPending = false;
    });
  }

  @HostListener('window:keydown', ['$event'])
  onKeydown(e: KeyboardEvent): void {
    if (e.key === 'Escape') {
      this.closeMobileMenu();
      this.closeModal();
      this.closeLightbox();
    }
    if (this.lightboxOpen) {
      if (e.key === 'ArrowRight') this.lightboxNext();
      if (e.key === 'ArrowLeft')  this.lightboxPrev();
    }
  }

  // Navigation
  toggleMobileMenu(): void { this.mobileMenuOpen = !this.mobileMenuOpen; }
  closeMobileMenu(): void  { this.mobileMenuOpen = false; }

  scrollTo(id: string): void {
    this.closeMobileMenu();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  navigateTo(href: string): void {
    if (href.startsWith('/')) {
      this.router.navigateByUrl(href);
    } else if (href.startsWith('#')) {
      this.scrollTo(href.slice(1));
    }
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Modal
  openModal(dish: MenuItem): void  { this.selectedDish = dish; }
  closeModal(): void               { this.selectedDish = null; }

  // Lightbox
  openLightbox(index: number): void {
    this.lightboxIndex = index;
    this.lightboxOpen = true;
  }
  closeLightbox(): void { this.lightboxOpen = false; }
  lightboxNext(): void  { this.lightboxIndex = (this.lightboxIndex + 1) % this.galleryImages.length; }
  lightboxPrev(): void  { this.lightboxIndex = (this.lightboxIndex - 1 + this.galleryImages.length) % this.galleryImages.length; }

  // Reservation
  submitReservation(): void {
    if (this.reservationForm.invalid) {
      this.reservationForm.markAllAsTouched();
      return;
    }
    this.reservationState = 'submitting';
    this.reservationService.submitReservation(this.reservationForm.value).subscribe({
      next: res => {
        this.reservationState = 'success';
        this.reservationMessage = res.message;
        this.reservationForm.reset({ guests: 2 });
      },
      error: () => {
        this.reservationState = 'error';
        this.reservationMessage = 'Something went wrong. Please call us directly at ' + this.config.phone;
      },
    });
  }

  get f() { return this.reservationForm.controls; }

  isNavActive(href: string): boolean {
    const id = href.startsWith('#') ? href.slice(1) : href.slice(1);
    return this.activeSection === id;
  }

  getSpiceStars(level?: number): string {
    if (!level) return '';
    return '🌶️'.repeat(level);
  }

  getDietaryBadge(dietary?: string): string {
    if (dietary === 'veg')     return '🟢 Veg';
    if (dietary === 'non-veg') return '🔴 Non-Veg';
    return '';
  }

  ngOnDestroy(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('scroll', this.onScrollBound);
    }
    this.observers.forEach(o => o.disconnect());
    this.revealObserver?.disconnect();
  }
}
