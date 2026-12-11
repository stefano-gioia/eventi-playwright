export interface Evento {
  id: number;
  titolo: string;
  categoria: 'Workshop' | 'Talk' | 'Hackathon' | 'Open day';
  data: string; // ISO
  luogo: string;
  descrizione: string;
  postiTotali: number;
  postiLiberi: number;
  icona: string;
}

export interface Iscrizione {
  id: string;
  eventoId: number;
  titoloEvento: string;
  dataEvento: string;
  nome: string;
  email: string;
  persone: number;
}
