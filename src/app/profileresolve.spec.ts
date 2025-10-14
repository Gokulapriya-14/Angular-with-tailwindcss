import { TestBed } from '@angular/core/testing';

import { Profileresolve } from './profileresolve';

describe('Profileresolve', () => {
  let service: Profileresolve;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Profileresolve);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
