import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      import('./features/home/home.module').then(m => m.HomeModule),
  },
  {
    path: 'story',
    loadChildren: () =>
      import('./features/story/story.module').then(m => m.StoryModule),
  },
  {
    path: 'menu',
    loadChildren: () =>
      import('./features/menu/menu.module').then(m => m.MenuModule),
  },
  {
    path: 'dishes',
    loadChildren: () =>
      import('./features/dishes/dishes.module').then(m => m.DishesModule),
  },
  {
    path: 'ambience',
    loadChildren: () =>
      import('./features/ambience/ambience.module').then(m => m.AmbienceModule),
  },
  {
    path: 'gallery',
    loadChildren: () =>
      import('./features/gallery/gallery.module').then(m => m.GalleryModule),
  },
  {
    path: 'reservations',
    loadChildren: () =>
      import('./features/reservations/reservations.module').then(m => m.ReservationsModule),
  },
  {
    path: 'contact',
    loadChildren: () =>
      import('./features/contact/contact.module').then(m => m.ContactModule),
  },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    scrollPositionRestoration: 'top',
    anchorScrolling: 'enabled',
  })],
  exports: [RouterModule],
})
export class AppRoutingModule { }
