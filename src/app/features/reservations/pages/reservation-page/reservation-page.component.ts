import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReservationService } from '../../../../core/services/reservation.service';
import { SITARA_CONFIG } from '../../../../core/config/sitara.config';
import { Router } from '@angular/router';

@Component({
  selector: 'app-reservation-page',
  templateUrl: './reservation-page.component.html',
  styleUrls: ['./reservation-page.component.scss'],
})
export class ReservationPageComponent implements OnInit {
  config = SITARA_CONFIG;
  form!: FormGroup;
  state: 'idle' | 'submitting' | 'success' | 'error' = 'idle';
  message = '';
  minDate = '';

  constructor(
    private fb: FormBuilder,
    private reservationService: ReservationService,
    public router: Router,
  ) {}

  ngOnInit(): void {
    this.minDate = new Date().toISOString().split('T')[0];
    this.form = this.fb.group({
      name:            ['', [Validators.required, Validators.minLength(2)]],
      phone:           ['', [Validators.required, Validators.pattern(/^[+\d\s()-]{7,15}$/)]],
      email:           ['', [Validators.email]],
      date:            ['', [Validators.required]],
      time:            ['', [Validators.required]],
      guests:          [2,  [Validators.required, Validators.min(1), Validators.max(20)]],
      occasion:        [''],
      specialRequests: [''],
    });
  }

  get f() { return this.form.controls; }

  submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.state = 'submitting';
    this.reservationService.submitReservation(this.form.value).subscribe({
      next: res => { this.state = 'success'; this.message = res.message; this.form.reset({ guests: 2 }); },
      error: ()  => { this.state = 'error'; this.message = 'Something went wrong. Please call us at ' + this.config.phone; },
    });
  }
}
