import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionHistorialComponent } from './gestion-historial.component';

describe('GestionHistorialComponent', () => {
  let component: GestionHistorialComponent;
  let fixture: ComponentFixture<GestionHistorialComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionHistorialComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(GestionHistorialComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
