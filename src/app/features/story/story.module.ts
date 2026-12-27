import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { StoryPageComponent } from './pages/story-page/story-page.component';

@NgModule({
  declarations: [StoryPageComponent],
  imports: [
    CommonModule,
    RouterModule.forChild([{ path: '', component: StoryPageComponent }]),
  ],
})
export class StoryModule {}
