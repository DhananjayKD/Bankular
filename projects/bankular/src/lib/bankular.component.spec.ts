import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BankularComponent } from './bankular.component';

describe('BankularComponent', () => {
  let component: BankularComponent;
  let fixture: ComponentFixture<BankularComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BankularComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BankularComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
