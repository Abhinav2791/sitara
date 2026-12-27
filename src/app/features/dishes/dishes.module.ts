import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DishesPageComponent } from './pages/dishes-page/dishes-page.component';

@NgModule({
  declarations: [DishesPageComponent],
  imports: [
    CommonModule,
    RouterModule.forChild([{ path: '', component: DishesPageComponent }]),
  ],
})
export class DishesModule {}
