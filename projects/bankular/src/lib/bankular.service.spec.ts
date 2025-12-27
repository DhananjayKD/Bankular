import { TestBed } from '@angular/core/testing';

import { BankularService } from './bankular.service';

describe('BankularService', () => {
  let service: BankularService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BankularService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
