import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApprovisionnementForm } from './approvisionnement-form';

describe('ApprovisionnementForm', () => {
  let component: ApprovisionnementForm;
  let fixture: ComponentFixture<ApprovisionnementForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApprovisionnementForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApprovisionnementForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
