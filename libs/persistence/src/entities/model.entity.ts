import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { BaseEntity } from './base.entity';
import { Vehicle } from './vehicle.entity';
import { Brand } from './brand.entity';

@Index(['brandId', 'name'], { unique: true })
@Entity('models')
export class Model extends BaseEntity {
  @Column()
  name!: string;

  @Column({ name: 'brand_id' })
  brandId!: string;

  @ManyToOne(() => Brand, (brand) => brand.models)
  @JoinColumn({ name: 'brand_id' })
  brand!: Brand;

  @OneToMany(() => Vehicle, (vehicle) => vehicle.model)
  vehicles!: Vehicle[];
}
