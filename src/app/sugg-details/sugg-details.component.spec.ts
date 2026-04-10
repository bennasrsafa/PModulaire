import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuggDetailsComponent } from './sugg-details.component';

describe('SuggDetailsComponent', () => {
  let component: SuggDetailsComponent;
  let fixture: ComponentFixture<SuggDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SuggDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SuggDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
