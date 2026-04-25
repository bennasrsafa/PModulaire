import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SuggestionService } from '../../../core/Services/suggestion.service';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html'
})
export class SuggestionFormComponent implements OnInit {
  id!: number;
  isUpdateMode: boolean = false;

  // Liste des catégories demandée par le template HTML
  categories: string[] = [
    'Infrastructure et bâtiments',
    'Technologie et services numériques',
    'Restauration et cafétéria',
    'Hygiène et environnement',
    'Transport et mobilité',
    'Activités et événements',
    'Sécurité',
    'Communication interne',
    'Accessibilité',
    'Autre'
  ];

  suggestionForm = new FormGroup({
    title: new FormControl('', [Validators.required, Validators.minLength(5)]),
    description: new FormControl('', [Validators.required, Validators.minLength(30)]),
    category: new FormControl('', [Validators.required]),
    status: new FormControl('en attente'),
    nbLikes: new FormControl(0)
  });

  constructor(
    private service: SuggestionService,
    private router: Router,
    private actR: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.id = this.actR.snapshot.params['id'];
    if (this.id) {
      this.isUpdateMode = true;
      this.service.getSuggestionById(this.id).subscribe((data) => {
        this.suggestionForm.patchValue(data); // Remplit le formulaire pour modification
      });
    }
  }

  onSubmit(): void {
    if (this.suggestionForm.valid) {
      const suggestionData: any = this.suggestionForm.getRawValue();
      
      if (this.isUpdateMode) {
        this.service.updateSuggestion(this.id, suggestionData).subscribe(() => {
          this.router.navigate(['/suggestions']);
        });
      } else {
        this.service.addSuggestion(suggestionData).subscribe(() => {
          this.router.navigate(['/suggestions']);
        });
      }
    }
  }
}