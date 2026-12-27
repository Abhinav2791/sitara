import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { MenuItem, MenuCategory, MENU_ITEMS } from '../../shared/models/menu-item.model';

@Injectable({ providedIn: 'root' })
export class MenuService {
  private items: MenuItem[] = MENU_ITEMS;

  getAll(): Observable<MenuItem[]> {
    return of(this.items.filter(i => i.isAvailable));
  }

  getByCategory(category: MenuCategory): Observable<MenuItem[]> {
    return of(this.items.filter(i => i.category === category && i.isAvailable));
  }

  getSignatureDishes(): Observable<MenuItem[]> {
    return of(this.items.filter(i => i.isSignature && i.isAvailable));
  }

  search(query: string): Observable<MenuItem[]> {
    const q = query.toLowerCase().trim();
    if (!q) return this.getAll();
    return of(
      this.items.filter(i =>
        i.isAvailable && (
          i.name.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q) ||
          (i.tags?.some(t => t.includes(q)))
        )
      )
    );
  }
}
