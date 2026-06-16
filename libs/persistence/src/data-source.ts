import 'dotenv/config';
import { DataSource, DataSourceOptions } from 'typeorm';
import { User } from './entities/user.entity';
import { Brand } from './entities/brand.entity';
import { Model } from './entities/model.entity';
import { Vehicle } from './entities/vehicle.entity';

export const dataSourceOptions: DataSourceOptions = {
  type: 'mssql',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT ?? 1433),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [User, Brand, Model, Vehicle],
  migrations: ['libs/persistence/src/migrations/*.ts'],
  synchronize: false,
  options: {
    encrypt: false,
  },
};

export default new DataSource(dataSourceOptions);
