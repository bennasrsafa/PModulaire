import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SuggestionsComponent } from './suggestions.component';
import { ListSuggestionComponent } from '../../core/list-suggestion/list-suggestion.component';
import { SuggDetailsComponent } from '../../sugg-details/sugg-details.component';
import { SuggestionFormComponent } from './suggestion-form/suggestion-form.component';

const routes: Routes = [
  {
    path: '',
    component: SuggestionsComponent,
    children: [
      // Affiche la liste par défaut
      { path: '', component: ListSuggestionComponent },
      
      // Route pour l'ajout d'une nouvelle suggestion 
      { path: 'add', component: SuggestionFormComponent },
      
      // Route pour la modification d'une suggestion existante 
      // L'id envoyé dans l'URL permet de charger les données 
      { path: 'add/:id', component: SuggestionFormComponent },
      
      // Route pour afficher les détails d'une suggestion 
      { path: ':id', component: SuggDetailsComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SuggestionsRoutingModule { }