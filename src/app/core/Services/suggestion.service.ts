import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Suggestion } from '../../models/suggestion';

@Injectable({
  providedIn: 'root'
})
export class SuggestionService {
  // URL de l'API générée par votre backend 
  private suggestionUrl = 'http://localhost:3000/suggestions';

  constructor(private http: HttpClient) { } // Injection de HttpClient [cite: 53]

  // Récupérer toutes les suggestions (GET) [cite: 55]
  getSuggestionsList(): Observable<Suggestion[]> {
    return this.http.get<Suggestion[]>(this.suggestionUrl);
  }

  // Récupérer une suggestion par ID (GET) [cite: 59]
  getSuggestionById(id: number): Observable<Suggestion> {
    return this.http.get<Suggestion>(`${this.suggestionUrl}/${id}`);
  }

  // Ajouter une suggestion (POST) [cite: 65]
  addSuggestion(suggestion: Suggestion): Observable<Suggestion> {
    return this.http.post<Suggestion>(this.suggestionUrl, suggestion);
  }

  // Mettre à jour une suggestion (PUT) [cite: 67]
  updateSuggestion(id: number, suggestion: Suggestion): Observable<Suggestion> {
    return this.http.put<Suggestion>(`${this.suggestionUrl}/${id}`, suggestion);
  }

  // Supprimer une suggestion (DELETE) [cite: 62]
  deleteSuggestion(id: number): Observable<void> {
    return this.http.delete<void>(`${this.suggestionUrl}/${id}`);
  }

  // Mettre à jour les likes [cite: 80]
  updateLikes(suggestion: Suggestion): Observable<Suggestion> {
    return this.http.put<Suggestion>(`${this.suggestionUrl}/${suggestion.id}`, {
      ...suggestion,
      nbLikes: suggestion.nbLikes + 1
    });
  }
}