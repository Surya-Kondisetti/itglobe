import { TestBed } from '@angular/core/testing';

import { GoogleImageServiceService } from './google-image-service.service';

describe('GoogleImageServiceService', () => {
  let service: GoogleImageServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GoogleImageServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
