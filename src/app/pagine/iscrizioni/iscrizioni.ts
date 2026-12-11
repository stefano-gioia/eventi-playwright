import { Component, inject } from '@angular/core';
import { EventiService } from '../../eventi.service';

@Component({
  selector: 'app-iscrizioni',
  templateUrl: './iscrizioni.html',
  styleUrl: './iscrizioni.css',
})
export class Iscrizioni {
  protected readonly servizio = inject(EventiService);
}
