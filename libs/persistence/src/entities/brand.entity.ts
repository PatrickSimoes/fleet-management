import { Column, Entity, OneToMany } from 'typeorm';
import { BaseEntity } from './base.entity';
import { Model } from './model.entity';

@Entity('brands')
export class Brand extends BaseEntity {
  @Column({ unique: true })
  name!: string;

  @OneToMany(() => Model, (model) => model.brand)
  models!: Model[];
}
