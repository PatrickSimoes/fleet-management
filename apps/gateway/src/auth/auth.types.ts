import { Request } from 'express';
import { JwtPayload } from '@app/contracts';

export interface AuthenticatedRequest extends Request {
  user?: JwtPayload;
}
