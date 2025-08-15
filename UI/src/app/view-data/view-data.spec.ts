import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewData } from './view-data';

describe('ViewData', () => {
  let component: ViewData;
  let fixture: ComponentFixture<ViewData>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewData]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewData);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
