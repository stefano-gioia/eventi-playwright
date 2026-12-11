import { Component, inject, input, output, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Evento } from '../eventi.model';
import { EventiService } from '../eventi.service';

@Component({
  selector: 'app-dettaglio-evento',
  imports: [DatePipe, FormsModule],
  templateUrl: './dettaglio-evento.html',
  styleUrl: './dettaglio-evento.css',
})
export class DettaglioEvento {
  private readonly servizio = inject(EventiService);

  readonly evento = input.required<Evento>();
  readonly chiudi = output<void>();

  nome = '';
  email = '';
  persone = 1;
  readonly confermata = signal(false);

  conferma(): void {
    this.servizio.iscrivi(this.evento(), this.nome, this.email, this.persone);
    this.confermata.set(true);
  }
}
