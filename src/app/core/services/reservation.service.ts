import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { ReservationRequest, ReservationResponse } from '../../shared/models/reservation.model';

/**
 * ReservationService
 *
 * Currently operates as a demonstration form.
 * Replace the simulateBooking() implementation with a real HTTP call
 * once a backend endpoint or third-party booking service is configured.
 */
@Injectable({ providedIn: 'root' })
export class ReservationService {

  submitReservation(request: ReservationRequest): Observable<ReservationResponse> {
    // ⚠️ DEMO MODE: No data is transmitted or stored.
    // Replace with: return this.http.post<ReservationResponse>('/api/reservations', request);
    console.log('[ReservationService] Demo reservation request:', request);
    const ref = 'SITARA-' + Date.now().toString(36).toUpperCase();
    return of({
      success: true,
      message: `Thank you, ${request.name}! Your reservation request has been received. We will confirm your table via phone shortly.`,
      referenceId: ref,
    }).pipe(delay(1500));
  }
}
