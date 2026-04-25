import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Suggestion } from '../../models/suggestion';
import { SuggestionService } from '../Services/suggestion.service';

@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.component.html',
  styleUrls: ['./list-suggestion.component.css']
})
export class ListSuggestionComponent implements OnInit {
  suggestions: Suggestion[] = [];
  searchText: string = '';
  favorites: Suggestion[] = [];

  constructor(
    private router: Router,
    private service: SuggestionService
  ) {}

  ngOnInit(): void {
    this.loadSuggestions();
  }

  loadSuggestions(): void {
    this.service.getSuggestionsList().subscribe(data => {
      this.suggestions = data;
    });
  }

  // Getter pour filtrer la liste selon la recherche
  get filteredSuggestions(): Suggestion[] {
    if (!this.searchText) return this.suggestions;
    const text = this.searchText.toLowerCase();
    return this.suggestions.filter(s =>
      s.title.toLowerCase().includes(text) ||
      s.category.toLowerCase().includes(text)
    );
  }

  like(suggestion: Suggestion): void {
    this.service.updateLikes(suggestion).subscribe(() => {
      this.loadSuggestions();
    });
  }

  addToFavorites(suggestion: Suggestion): void {
    const alreadyAdded = this.favorites.find(f => f.id === suggestion.id);
    if (!alreadyAdded) {
      this.favorites.push(suggestion);
      alert(`"${suggestion.title}" ajoutée aux favoris ! ⭐`);
    } else {
      alert('Cette suggestion est déjà dans vos favoris !');
    }
  }

delete(id: number): void {
  if(confirm("Voulez-vous vraiment supprimer cette suggestion ?")) {
    this.service.deleteSuggestion(id).subscribe(() => {
      // On rafraîchit les données locales
      this.loadSuggestions();
      // On s'assure d'être sur la page de la liste 
      this.router.navigate(['/suggestions']);
    });
  }
}

// Pour le point n°13 : rediriger vers le formulaire avec l'ID [cite: 68, 69]
goToUpdate(id: number): void {
  this.router.navigate(['/suggestions/add', id]); 
}

  goToDetails(id: number): void {
    this.router.navigate(['/suggestions', id]);
  }

  goToForm(): void {
    this.router.navigate(['/suggestions/add']);
  }

  getStatusColor(status: string): string {
    if (status === 'acceptee' || status === 'ACCEPTÉE') return '#198754';
    if (status === 'refusee' || status === 'REFUSÉE') return '#dc3545';
    return '#fd7e14';
  }

  getStatusLabel(status: string): string {
    if (status === 'acceptee' || status === 'ACCEPTÉE') return 'ACCEPTÉE';
    if (status === 'refusee' || status === 'REFUSÉE') return 'REFUSÉE';
    return 'EN ATTENTE';
  }
}