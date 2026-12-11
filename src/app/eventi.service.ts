import { Injectable, signal } from '@angular/core';
import { Evento, Iscrizione } from './eventi.model';
import { EVENTI } from './eventi.data';

const CHIAVE_ISCRIZIONI = 'eventi-its.iscrizioni';

@Injectable({ providedIn: 'root' })
export class EventiService {
  readonly eventi = signal<Evento[]>(structuredClone(EVENTI));
  readonly iscrizioni = signal<Iscrizione[]>(this.caricaIscrizioni());

  iscrivi(evento: Evento, nome: string, email: string, persone: number): void {
    // Aggiorna i posti disponibili dell'evento
    evento.postiLiberi = evento.postiLiberi - persone;

    const nuova: Iscrizione = {
      id: crypto.randomUUID(),
      eventoId: evento.id,
      titoloEvento: evento.titolo,
      dataEvento: evento.data,
      nome,
      email,
      persone,
    };
    this.iscrizioni.update((lista) => [...lista, nuova]);
    this.salvaIscrizioni();
  }

  annulla(id: string): void {
    this.iscrizioni.update((lista) => lista.filter((i) => i.id !== id));
    this.salvaIscrizioni();
  }

  private caricaIscrizioni(): Iscrizione[] {
    const salvate = localStorage.getItem(CHIAVE_ISCRIZIONI);
    return salvate ? JSON.parse(salvate) : [];
  }

  private salvaIscrizioni(): void {
    localStorage.setItem(CHIAVE_ISCRIZIONI, JSON.stringify(this.iscrizioni()));
  }
}
