import { Injectable } from '@nestjs/common';

export interface HealthStatus {
  status: 'ok';
  service: 'agenda-pet-api';
}

@Injectable()
export class HealthService {
  check(): HealthStatus {
    return { status: 'ok', service: 'agenda-pet-api' };
  }
}
