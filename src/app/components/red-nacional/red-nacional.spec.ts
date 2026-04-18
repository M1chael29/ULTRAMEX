import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RedNacional } from './red-nacional';

describe('RedNacional', () => {
  let component: RedNacional;
  let fixture: ComponentFixture<RedNacional>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RedNacional],
    }).compileComponents();

    fixture = TestBed.createComponent(RedNacional);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
