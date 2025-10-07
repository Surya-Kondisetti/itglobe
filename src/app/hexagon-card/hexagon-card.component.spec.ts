import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HexagonCardComponent } from './hexagon-card.component';

describe('HexagonCardComponent', () => {
  let component: HexagonCardComponent;
  let fixture: ComponentFixture<HexagonCardComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HexagonCardComponent]
    });
    fixture = TestBed.createComponent(HexagonCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
