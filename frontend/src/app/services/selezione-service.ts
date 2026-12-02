import { Injectable, computed, signal } from '@angular/core';
import { Brano } from '../models/brano';

@Injectable({ providedIn: 'root' })
export class SelezioneService {
  brani = signal<Brano[]>([]);
  totale = computed(() =>
    this.brani().reduce((somma, b) => somma + b.durata_min, 0));

  aggiungi(b: Brano) {
    if (this.brani().some(x => x.id === b.id)) return;
    this.brani.update(lista => [...lista, b]);
  }

  rimuovi(id: number) {
    this.brani.update(lista => lista.filter(x => x.id !== id));
  }

  svuota() {
    this.brani.set([]);
  }
}
