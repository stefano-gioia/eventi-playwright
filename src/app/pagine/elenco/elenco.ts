import { Component, inject, signal } from '@angular/core';
import { EventiService } from '../../eventi.service';
import { Evento } from '../../eventi.model';
import { EventoCard } from '../../evento-card/evento-card';
import { DettaglioEvento } from '../../dettaglio-evento/dettaglio-evento';

@Component({
  selector: 'app-elenco',
  imports: [EventoCard, DettaglioEvento],
  templateUrl: './elenco.html',
  styleUrl: './elenco.css',
})
export class Elenco {
  protected readonly servizio = inject(EventiService);
  protected readonly selezionato = signal<Evento | null>(null);
}
