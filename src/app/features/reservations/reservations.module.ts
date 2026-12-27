import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { ReservationPageComponent } from './pages/reservation-page/reservation-page.component';

@NgModule({
  declarations: [ReservationPageComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule.forChild([{ path: '', component: ReservationPageComponent }]),
  ],
})
export class ReservationsModule {}
