import { Component, OnInit } from '@angular/core';
import { MenuService } from '../../../../core/services/menu.service';
import { MenuItem, MenuCategory, MENU_CATEGORIES } from '../../../../shared/models/menu-item.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu-page',
  templateUrl: './menu-page.component.html',
  styleUrls: ['./menu-page.component.scss'],
})
export class MenuPageComponent implements OnInit {
  allItems: MenuItem[] = [];
  filteredItems: MenuItem[] = [];
  activeCategory: MenuCategory | 'all' = 'all';
  dietaryFilter: 'all' | 'veg' | 'non-veg' = 'all';
  searchQuery = '';
  selectedDish: MenuItem | null = null;
  categories = MENU_CATEGORIES;

  constructor(
    private menuService: MenuService,
    public router: Router
  ) {}

  ngOnInit(): void {
    this.menuService.getAll().subscribe(items => {
      this.allItems = items;
      this.filteredItems = items;
    });
  }

  selectCategory(cat: MenuCategory | 'all'): void {
    this.activeCategory = cat;
    this.applyFilters();
  }

  setDietaryFilter(filter: 'all' | 'veg' | 'non-veg'): void {
    this.dietaryFilter = filter;
    this.applyFilters();
  }

  onSearch(): void {
    this.applyFilters();
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.applyFilters();
  }

  private applyFilters(): void {
    let items = this.allItems;
    if (this.activeCategory !== 'all') {
      items = items.filter(i => i.category === this.activeCategory);
    }
    if (this.dietaryFilter !== 'all') {
      items = items.filter(i => i.dietary === this.dietaryFilter);
    }
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase().trim();
      items = items.filter(i =>
        i.name.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q)
      );
    }
    this.filteredItems = items;
  }

  openModal(dish: MenuItem): void  { this.selectedDish = dish; }
  closeModal(): void               { this.selectedDish = null; }

  getCategoryLabel(cat: MenuCategory): string {
    return this.categories.find(c => c.id === cat)?.label || cat;
  }

  getSpiceStars(level?: number): string {
    if (!level) return '';
    return '🌶️'.repeat(level);
  }

  getDietaryBadge(dietary?: string): string {
    if (dietary === 'veg')     return '🟢';
    if (dietary === 'non-veg') return '🔴';
    return '';
  }
}
