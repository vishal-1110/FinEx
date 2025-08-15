import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InExTable } from './in-ex-table';

describe('InExTable', () => {
  let component: InExTable;
  let fixture: ComponentFixture<InExTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InExTable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InExTable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
