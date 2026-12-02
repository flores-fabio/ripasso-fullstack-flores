import { Component, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BranoService } from '../../services/brano-service';
import { SelezioneService } from '../../services/selezione-service';

@Component({
  selector: 'app-selezione',
  imports: [FormsModule, DecimalPipe],
  templateUrl: './selezione.html'
})
export class Selezione {
  selezione = inject(SelezioneService);
  private service = inject(BranoService);
  utente = signal('');
  messaggio = signal('');
  errore = signal('');

  salva() {
    this.errore.set('');
    this.messaggio.set('');
    const totale = Math.round(this.selezione.totale() * 100) / 100;
    const ids = this.selezione.brani().map(b => b.id);
    this.service.creaPlaylist(this.utente(), totale, ids).subscribe({
      next: r => {
        this.messaggio.set('Playlist salvata, id ' + r.id);
        this.selezione.svuota();
        this.utente.set('');
      },
      error: err => this.errore.set('Errore ' + err.status)
    });
  }
}
