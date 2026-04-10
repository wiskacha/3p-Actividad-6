import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponenteItem } from './componente-item';

describe('ComponenteItem', () => {
  let component: ComponenteItem;
  let fixture: ComponentFixture<ComponenteItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponenteItem],
    }).compileComponents();

    fixture = TestBed.createComponent(ComponenteItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
