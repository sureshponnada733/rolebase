import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Newapplication } from './newapplication';

describe('Newapplication', () => {
  let component: Newapplication;
  let fixture: ComponentFixture<Newapplication>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Newapplication],
    }).compileComponents();

    fixture = TestBed.createComponent(Newapplication);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
