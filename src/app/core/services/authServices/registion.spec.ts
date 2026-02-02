import { TestBed } from '@angular/core/testing';

import { Registion } from './registion';

describe('Registion', () => {
  let service: Registion;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Registion);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
