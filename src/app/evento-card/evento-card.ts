import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Evento } from '../eventi.model';

@Component({
  selector: 'app-evento-card',
  imports: [DatePipe],
  templateUrl: './evento-card.html',
  styleUrl: './evento-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventoCard {
  readonly evento = input.required<Evento>();
  readonly apri = output<Evento>();
}
