import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TicketService } from '../../services/ticket';

@Component({
  selector: 'app-ticket-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ticket-form.html',
  styleUrls: ['./ticket-form.css']
})
export class TicketFormComponent {
  ticket = {
    titulo: '',
    descripcion: ''
  };

  constructor(
    private ticketService: TicketService,
    private router: Router
  ) {}

  guardarTicket(): void {
    if (!this.ticket.titulo || !this.ticket.descripcion) {
      alert('Por favor, completa el título y la descripción.');
      return;
    }

    this.ticketService.createTicket(this.ticket).subscribe({
      next: () => {
        alert('¡Ticket creado con éxito!');
        this.router.navigate(['/tickets']);
      },
      error: (err) => {
        console.error('Error al guardar:', err);
        alert('Ocurrió un error al conectar con la API de Render.');
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/tickets']);
  }
}