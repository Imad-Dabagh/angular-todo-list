import { Component } from '@angular/core';
import { Tache } from './models';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent {
  public taches: Tache[] = [];
  public tache: Tache = this.nouvelleTache();

  public ajouterTache(): void {
    if (this.tache.titre === '') {
      alert('Veuillez remplir le champ');
      return;
    }

    this.tache.id = Math.floor(Math.random() * 5000);
    this.taches.push(this.tache);
    this.tache = this.nouvelleTache();
  }

  private nouvelleTache(): Tache {
    return {
      id: 0,
      titre: '',
      description: '',
      priorite: 3,
      date: '',
      rappelles: false
    };
  }
}
