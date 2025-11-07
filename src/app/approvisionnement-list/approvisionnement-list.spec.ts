import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApprovisionnementList } from './approvisionnement-list';

describe('ApprovisionnementList', () => {
  let component: ApprovisionnementList;
  let fixture: ComponentFixture<ApprovisionnementList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApprovisionnementList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApprovisionnementList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
