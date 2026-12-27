// Reservation model
export interface ReservationRequest {
  name: string;
  phone: string;
  email?: string;
  date: string;
  time: string;
  guests: number;
  occasion?: string;
  specialRequests?: string;
}

export interface ReservationResponse {
  success: boolean;
  message: string;
  referenceId?: string;
}
