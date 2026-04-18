import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';
import { ListSuggestionComponent } from '../../../core/list-suggestion/list-suggestion.component';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html',
  styleUrl: './suggestion-form.component.css'
})
export class SuggestionFormComponent {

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
    title: new FormControl('', [
      Validators.required,
      Validators.minLength(5),
      Validators.pattern('^[A-Z][a-zA-Z ]*$')
    ]),
    description: new FormControl('', [
      Validators.required,
      Validators.minLength(30)
    ]),
    category: new FormControl('', [Validators.required]),
    date: new FormControl({ value: this.getTodayDate(), disabled: true }),
    status: new FormControl({ value: 'en attente', disabled: true })
  });

  constructor(private router: Router) {}

  getTodayDate(): string {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
  }

  onSubmit(): void {
    if (this.suggestionForm.valid) {
      const newId = ListSuggestionComponent.suggestions.length > 0
        ? Math.max(...ListSuggestionComponent.suggestions.map(s => s.id)) + 1
        : 1;

      const newSuggestion: Suggestion = {
        id: newId,
        title: this.suggestionForm.get('title')!.value!,
        description: this.suggestionForm.get('description')!.value!,
        category: this.suggestionForm.get('category')!.value!,
        date: new Date(),
        status: 'en_attente',
        nbLikes: 0
      };

      ListSuggestionComponent.suggestions.push(newSuggestion);
      this.router.navigate(['/suggestions']);
    }
  }
}