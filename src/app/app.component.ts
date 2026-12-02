import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Tache } from './models';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  public taches: Tache[] = [];
  public tacheForm!: FormGroup;
  public submited: boolean = false;

  ngOnInit(): void {
    this.tacheForm = new FormGroup({
      id: new FormControl(null),
      titre: new FormControl(null, [Validators.required]),
      description: new FormControl(null),
      priorite: new FormControl(null, [Validators.required]),
      date: new FormControl(null, [Validators.required]),
      rappelles: new FormControl(false)
    });
  }

  public ajouterTache(): void {
    if (this.tacheForm.invalid) {
      this.submited = true;
      return;
    }

    const values = this.tacheForm.value;
    const tache: Tache = {
      id: Math.floor(Math.random() * 5000),
      titre: values.titre,
      description: values.description ?? '',
      priorite: Number(values.priorite),
      date: values.date,
      rappelles: values.rappelles ?? false
    };

    this.taches.push(tache);
    this.submited = false;
  }
}
