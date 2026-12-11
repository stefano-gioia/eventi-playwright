import { Routes } from '@angular/router';
import { Elenco } from './pagine/elenco/elenco';
import { Iscrizioni } from './pagine/iscrizioni/iscrizioni';
import { Info } from './pagine/info/info';

export const routes: Routes = [
  { path: '', component: Elenco, title: 'Eventi ITS' },
  { path: 'iscrizioni', component: Iscrizioni, title: 'Le mie iscrizioni' },
  { path: 'info', component: Info, title: 'Informazioni' },
  { path: '**', redirectTo: '' },
];
