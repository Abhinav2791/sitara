import { Component, OnInit, OnDestroy, ChangeDetectorRef, NgZone } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { SITARA_CONFIG } from './core/config/sitara.config';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit, OnDestroy {
  config = SITARA_CONFIG;

  // Cinematic Grand Arrival Intro state
  introVisible = true;
  introRevealing = false;

  // Header and navigation state
  navScrolled = false;
  mobileNavOpen = false;
  currentUrl = '/';
  activeSection = 'home';

  // Theme toggle state (Royal Night Palace / Royal Day Ivory)
  currentTheme: 'dark' | 'light' = 'dark';

  currentYear = new Date().getFullYear();

  navLinks = [
    { label: 'Home',     href: '/' },
    { label: 'Story',    href: '/story' },
    { label: 'Menu',     href: '/menu' },
    { label: 'Dishes',   href: '/dishes' },
    { label: 'Ambience', href: '/ambience' },
    { label: 'Contact',  href: '/contact' },
  ];

  // Fullscreen video preloader timers
  private introFallbackTimer?: ReturnType<typeof setTimeout>;
  private introHideTimer?: ReturnType<typeof setTimeout>;

  private scrollRaf = false;
  private onScrollBound = () => this.handleScroll();

  constructor(public router: Router, private cdr: ChangeDetectorRef, private ngZone: NgZone) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.currentUrl = event.urlAfterRedirects || event.url;
        this.closeMobileNav();
      });
  }

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      if (window.localStorage) {
        const savedTheme = localStorage.getItem('sitara_theme') as 'dark' | 'light' | null;
        if (savedTheme === 'light' || savedTheme === 'dark') {
          this.currentTheme = savedTheme;
        }
        document.documentElement.setAttribute('data-theme', this.currentTheme);
      }

      // Always redirect back to Home page when the user reloads the browser
      const navEntries = performance.getEntriesByType?.('navigation') as PerformanceNavigationTiming[] | undefined;
      const isReload = navEntries?.[0]?.type === 'reload' || window.location.pathname !== '/';
      if (isReload && (window.location.pathname !== '/' || window.location.hash)) {
        this.router.navigateByUrl('/', { replaceUrl: true });
      }
      if (isReload) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }

      // Passive scroll listener OUTSIDE NgZone so scrolling never triggers Angular CD
      this.ngZone.runOutsideAngular(() => {
        window.addEventListener('scroll', this.onScrollBound, { passive: true });
      });
    }
    this.playIntro();
  }

  ngOnDestroy(): void {
    if (this.introFallbackTimer) clearTimeout(this.introFallbackTimer);
    if (this.introHideTimer) clearTimeout(this.introHideTimer);
    if (typeof window !== 'undefined') {
      window.removeEventListener('scroll', this.onScrollBound);
    }
  }

  toggleTheme(): void {
    this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('sitara_theme', this.currentTheme);
      document.documentElement.setAttribute('data-theme', this.currentTheme);
    }
    this.cdr.detectChanges();
  }

  playIntro(): void {
    this.introVisible = true;
    this.introRevealing = false;
    this.cdr.detectChanges();

    // Safety fallback only if autoplay is blocked or video never loads
    if (this.introFallbackTimer) clearTimeout(this.introFallbackTimer);
    this.introFallbackTimer = setTimeout(() => {
      this.triggerReveal();
    }, 20000);
  }

  onIntroVideoCanPlay(event: Event): void {
    const video = event.target as HTMLVideoElement;
    if (video && video.paused) {
      video.muted = true;
      video.play().catch(() => {
        this.triggerReveal();
      });
    }
  }

  onIntroVideoTimeUpdate(event: Event): void {
    const video = event.target as HTMLVideoElement;
    if (
      video &&
      !this.introRevealing &&
      isFinite(video.duration) &&
      video.duration > 1.2 &&
      video.duration - video.currentTime <= 0.7
    ) {
      // Smoothly crossfade directly into the already-loaded homepage as the video reaches the dining hall
      this.triggerReveal();
    }
  }

  onIntroVideoEnded(): void {
    this.triggerReveal();
  }

  onIntroVideoError(): void {
    this.triggerReveal();
  }

  triggerReveal(): void {
    if (this.introFallbackTimer) {
      clearTimeout(this.introFallbackTimer);
      this.introFallbackTimer = undefined;
    }
    if (!this.introRevealing && this.introVisible) {
      this.introRevealing = true;
      this.cdr.detectChanges();
      this.introHideTimer = setTimeout(() => {
        this.introVisible = false;
        this.cdr.detectChanges();
      }, 720);
    }
  }

  skipIntro(): void {
    this.triggerReveal();
  }


  navigateTo(href: string): void {
    this.closeMobileNav();

    if (href.startsWith('/')) {
      this.router.navigateByUrl(href);
      return;
    }

    if (href.startsWith('#')) {
      const sectionId = href.substring(1);
      if (this.currentUrl !== '/' && !this.currentUrl.startsWith('/#')) {
        this.router.navigateByUrl('/').then(() => {
          setTimeout(() => this.smoothScrollToId(sectionId), 200);
        });
      } else {
        this.smoothScrollToId(sectionId);
      }
    }
  }

  private smoothScrollToId(id: string): void {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      this.activeSection = id;
    }
  }

  toggleMobileNav(): void {
    this.mobileNavOpen = !this.mobileNavOpen;
    document.body.style.overflow = this.mobileNavOpen ? 'hidden' : '';
  }

  closeMobileNav(): void {
    this.mobileNavOpen = false;
    document.body.style.overflow = '';
  }

  isLinkActive(href: string): boolean {
    if (href === '/') {
      return this.currentUrl === '/' || this.currentUrl === '';
    }
    if (href.startsWith('/')) {
      return this.currentUrl.startsWith(href);
    }
    if (href.startsWith('#')) {
      return this.currentUrl === '/' && this.activeSection === href.substring(1);
    }
    return false;
  }

  private handleScroll(): void {
    if (this.scrollRaf) return;
    this.scrollRaf = true;
    requestAnimationFrame(() => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const shouldScroll = scrollTop > 40;
      if (shouldScroll !== this.navScrolled) {
        this.ngZone.run(() => {
          this.navScrolled = shouldScroll;
        });
      }

      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? scrollTop / docHeight : 0;
      const bar = document.getElementById('scroll-progress');
      if (bar) bar.style.transform = `scaleX(${progress})`;
      this.scrollRaf = false;
    });
  }
}
