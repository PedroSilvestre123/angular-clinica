import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Especialidade } from './especialidade';

describe('Especialidade', () => {
  let component: Especialidade;
  let fixture: ComponentFixture<Especialidade>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Especialidade]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Especialidade);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
