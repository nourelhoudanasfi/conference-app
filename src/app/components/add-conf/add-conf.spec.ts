import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddConf } from './add-conf';

describe('AddConf', () => {
  let component: AddConf;
  let fixture: ComponentFixture<AddConf>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddConf],
    }).compileComponents();

    fixture = TestBed.createComponent(AddConf);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
