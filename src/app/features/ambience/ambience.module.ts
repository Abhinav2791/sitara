import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AmbiencePageComponent } from './pages/ambience-page/ambience-page.component';

@NgModule({
  declarations: [AmbiencePageComponent],
  imports: [
    CommonModule,
    RouterModule.forChild([{ path: '', component: AmbiencePageComponent }]),
  ],
})
export class AmbienceModule {}
