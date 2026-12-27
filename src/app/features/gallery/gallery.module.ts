import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { GalleryPageComponent } from './pages/gallery-page/gallery-page.component';

@NgModule({
  declarations: [GalleryPageComponent],
  imports: [
    CommonModule,
    RouterModule.forChild([{ path: '', component: GalleryPageComponent }]),
  ],
})
export class GalleryModule {}
