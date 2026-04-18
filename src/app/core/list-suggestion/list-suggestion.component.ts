import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Suggestion } from '../../models/suggestion';

@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.component.html',
  styleUrls: ['./list-suggestion.component.css']
})
export class ListSuggestionComponent {

  searchText: string = '';
  favorites: Suggestion[] = [];

  // ✅ Static pour être partagée avec SuggestionFormComponent
  static suggestions: Suggestion[] = [
    {
      id: 1,
      title: 'Organiser une journée team building',
      description: "Suggestion pour organiser une journée de team building pour renforcer les liens entre les membres de l'équipe.",
      category: 'Activités et événements',
      date: new Date('2025-01-20'),
      status: 'acceptee',
      nbLikes: 10
    },
    {
      id: 2,
      title: 'Améliorer le système de réservation',
      description: 'Proposition pour améliorer la gestion des réservations en ligne avec un système de confirmation automatique.',
      category: 'Technologie et services numériques',
      date: new Date('2025-01-15'),
      status: 'refusee',
      nbLikes: 0
    },
    {
      id: 3,
      title: 'Créer un système de récompenses',
      description: "Mise en place d'un programme de récompenses pour motiver les employés et reconnaître leurs efforts.",
      category: 'Communication interne',
      date: new Date('2025-01-25'),
      status: 'refusee',
      nbLikes: 0
    },
    {
      id: 4,
      title: "Moderniser interface utilisateur",
      description: "Refonte complète de l'interface utilisateur pour une meilleure expérience utilisateur globale.",
      category: 'Technologie et services numériques',
      date: new Date('2025-01-30'),
      status: 'en_attente',
      nbLikes: 0
    }
  ];

  // Getter pour accéder à la liste statique dans le template
  get suggestions(): Suggestion[] {
    return ListSuggestionComponent.suggestions;
  }

  constructor(private router: Router) {}

  get filteredSuggestions(): Suggestion[] {
    if (!this.searchText) return this.suggestions;
    const text = this.searchText.toLowerCase();
    return this.suggestions.filter(s =>
      s.title.toLowerCase().includes(text) ||
      s.category.toLowerCase().includes(text)
    );
  }

  like(suggestion: Suggestion): void {
    suggestion.nbLikes++;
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

  goToDetails(id: number): void {
    this.router.navigate(['/suggestions', id]);
  }

  goToForm(): void {
    this.router.navigate(['/suggestions/add']);
  }

  getStatusColor(status: string): string {
    if (status === 'acceptee') return '#198754';
    if (status === 'refusee') return '#dc3545';
    return '#fd7e14';
  }

  getStatusLabel(status: string): string {
    if (status === 'acceptee') return 'ACCEPTÉE';
    if (status === 'refusee') return 'REFUSÉE';
    return 'EN ATTENTE';
  }
}