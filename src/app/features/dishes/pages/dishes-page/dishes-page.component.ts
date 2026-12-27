import { Component, OnInit } from '@angular/core';
import { MenuService } from '../../../../core/services/menu.service';
import { MenuItem } from '../../../../shared/models/menu-item.model';

@Component({
  selector: 'app-dishes-page',
  templateUrl: './dishes-page.component.html',
  styleUrls: ['./dishes-page.component.scss'],
})
export class DishesPageComponent implements OnInit {
  dishes: MenuItem[] = [];
  activeFilter = 'all';

  filters = [
    { id: 'all',      label: 'All Signatures' },
    { id: 'biryani',  label: 'Biryanis' },
    { id: 'starters', label: 'Starters & Kebabs' },
    { id: 'curries',  label: 'Royal Curries' },
    { id: 'desserts', label: 'Desserts' },
  ];

  constructor(private menuService: MenuService) {}

  ngOnInit(): void {
    this.menuService.getSignatureDishes().subscribe(d => {
      this.dishes = d;
    });
  }

  get filteredDishes(): MenuItem[] {
    if (this.activeFilter === 'all') return this.dishes;
    if (this.activeFilter === 'starters') {
      return this.dishes.filter(d => d.category.includes('starter') || d.category.includes('tandoori'));
    }
    if (this.activeFilter === 'curries') {
      return this.dishes.filter(d => d.category.includes('main') || d.category.includes('curry'));
    }
    return this.dishes.filter(d => d.category.includes(this.activeFilter));
  }
}
