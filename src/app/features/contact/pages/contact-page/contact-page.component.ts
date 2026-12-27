import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SITARA_CONFIG } from '../../../../core/config/sitara.config';

@Component({
  selector: 'app-contact-page',
  templateUrl: './contact-page.component.html',
  styleUrls: ['./contact-page.component.scss'],
})
export class ContactPageComponent implements OnInit {
  config = SITARA_CONFIG;
  contactForm!: FormGroup;
  status: 'idle' | 'submitting' | 'success' | 'error' = 'idle';
  statusMessage = '';

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', [Validators.required, Validators.pattern(/^[+\d\s()-]{7,15}$/)]],
      email: ['', [Validators.email]],
      subject: ['General Inquiry', [Validators.required]],
      message: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  get f() {
    return this.contactForm.controls;
  }

  submitMessage(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.status = 'submitting';
    setTimeout(() => {
      this.status = 'success';
      this.statusMessage = 'Thank you for contacting Sitara! We have received your message and will respond shortly.';
      this.contactForm.reset({ subject: 'General Inquiry' });
    }, 900);
  }
}
