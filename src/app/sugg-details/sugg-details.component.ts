import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Suggestion } from '../models/suggestion';

@Component({
  selector: 'app-sugg-details',
  templateUrl: './sugg-details.component.html',
  styleUrl: './sugg-details.component.css'
})
export class SuggDetailsComponent implements OnInit {

  id!: number;
  suggestion: Suggestion | undefined;

  suggestions: Suggestion[] = [
    {
      id: 1,
      title: 'Organiser une journée team building',
      description: "Suggestion pour organiser une journée de team building pour renforcer les liens entre les membres de l'équipe.",
      category: 'Événements',
      date: new Date('2025-01-20'),
      status: 'acceptee',
      nbLikes: 10
    },
    {
      id: 2,
      title: 'Améliorer le système de réservation',
      description: 'Proposition pour améliorer la gestion des réservations en ligne avec un système de confirmation automatique.',
      category: 'Technologie',
      date: new Date('2025-01-15'),
      status: 'refusee',
      nbLikes: 0
    },
    {
      id: 3,
      title: 'Créer un système de récompenses',
      description: "Mise en place d'un programme de récompenses pour motiver les employés et reconnaître leurs efforts.",
      category: 'Ressources Humaines',
      date: new Date('2025-01-25'),
      status: 'refusee',
      nbLikes: 0
    },
    {
      id: 4,
      title: "Moderniser l'interface utilisateur",
      description: "Refonte complète de l'interface utilisateur pour une meilleure expérience utilisateur.",
      category: 'Technologie',
      date: new Date('2025-01-30'),
      status: 'en_attente',
      nbLikes: 0
    }
  ];

  constructor(private route: ActivatedRoute, private router: Router) {} //injection des dépendances

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.id = +params['id'];
      this.suggestion = this.suggestions.find(s => s.id === this.id);
    });
  }

  backToList(): void {
    this.router.navigate(['/suggestions']);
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