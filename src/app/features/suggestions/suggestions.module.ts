import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SuggestionsRoutingModule } from './suggestions-routing.module';
import { SuggestionsComponent } from './suggestions.component';
import { ListSuggestionComponent } from '../../core/list-suggestion/list-suggestion.component';
import { SuggDetailsComponent } from '../../sugg-details/sugg-details.component';
import { SuggestionDetailsComponent } from './suggestion-details/suggestion-details.component';
import { SuggestionFormComponent } from './suggestion-form/suggestion-form.component';

@NgModule({
  declarations: [
    SuggestionsComponent,
    ListSuggestionComponent,
    SuggDetailsComponent,
    SuggestionDetailsComponent,
    SuggestionFormComponent  // ✅ Déclaré ici
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,     // ✅ Indispensable pour les reactive forms
    SuggestionsRoutingModule
  ]
})
export class SuggestionsModule { }