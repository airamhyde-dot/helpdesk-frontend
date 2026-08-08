import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TicketService } from '../../services/ticket.service';

@Component({
  selector: 'app-ticket-form',
  templateUrl: './ticket-form.html',
  styleUrls: ['./ticket-form.css']
})
export class TicketFormComponent {
  ticket = {
    titulo: '',
    descripcion: '',
    prioridad: 'Media'
  };

  constructor(
    private ticketService: TicketService,
    private router: Router // <--- Inyectar el Router
  ) {}

  guardarTicket() {
    this.ticketService.createTicket(this.ticket).subscribe({
      next: (res) => {
        console.log('Ticket creado:', res);
        this.router.navigate(['/tickets']); // Redirige a la lista tras guardar
      },
      error: (err) => {
        console.error('Error al guardar el ticket:', err);
      }
    });
  }

  cancelar() {
    // Redirige de vuelta a la lista de tickets
    this.router.navigate(['/tickets']); 
  }
}