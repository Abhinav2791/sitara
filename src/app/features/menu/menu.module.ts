import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MenuPageComponent } from './pages/menu-page/menu-page.component';

@NgModule({
  declarations: [MenuPageComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild([{ path: '', component: MenuPageComponent }]),
  ],
})
export class MenuModule {}
