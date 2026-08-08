import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  // Tu URL real de Render + la ruta de la API
  private apiUrl = 'https://helpdesk-backend-mnel.onrender.com/api/tickets';

  constructor(private http: HttpClient) {}

  getTickets(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  createTicket(ticket: any): Observable<any> {
    return this.http.post(this.apiUrl, ticket);
  }
}