/**
 * Padrões de mensagem (request/response via ClientProxy.send) e de evento
 * (fire-and-forget via emit) trocados entre o gateway e os microserviços.
 */

export const VehiclesPatterns = {
  CREATE: 'vehicles.create',
  FIND_ALL: 'vehicles.findAll',
  FIND_ONE: 'vehicles.findOne',
  UPDATE: 'vehicles.update',
  REMOVE: 'vehicles.remove',
} as const;

export const ModelsPatterns = {
  CREATE: 'models.create',
  FIND_ALL: 'models.findAll',
  FIND_ONE: 'models.findOne',
  UPDATE: 'models.update',
  REMOVE: 'models.remove',
} as const;

export const BrandsPatterns = {
  CREATE: 'brands.create',
  FIND_ALL: 'brands.findAll',
  FIND_ONE: 'brands.findOne',
  UPDATE: 'brands.update',
  REMOVE: 'brands.remove',
} as const;

export const UsersPatterns = {
  CREATE: 'users.create',
  FIND_ALL: 'users.findAll',
  FIND_ONE: 'users.findOne',
  UPDATE: 'users.update',
  REMOVE: 'users.remove',
  FIND_BY_EMAIL: 'users.findByEmail',
} as const;

export const AuthPatterns = {
  LOGIN: 'auth.login',
} as const;

/** Eventos de domínio emitidos pelo vehicles-svc (pub/sub interno). */
export const EventPatterns = {
  VEHICLE_CREATED: 'vehicle.created',
  VEHICLE_UPDATED: 'vehicle.updated',
  VEHICLE_DELETED: 'vehicle.deleted',
} as const;
