import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComponenteNegocios } from './componente-negocios';

describe('ComponenteNegocios', () => {
  let component: ComponenteNegocios;
  let fixture: ComponentFixture<ComponenteNegocios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponenteNegocios],
    }).compileComponents();

    fixture = TestBed.createComponent(ComponenteNegocios);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
