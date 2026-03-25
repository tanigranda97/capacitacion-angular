import { TestBed } from '@angular/core/testing';

import { DragonballServiceTs } from './dragonball.service.ts';

describe('DragonballServiceTs', () => {
  let service: DragonballServiceTs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DragonballServiceTs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
