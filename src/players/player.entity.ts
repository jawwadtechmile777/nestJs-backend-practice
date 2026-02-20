import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('players') // table name
export class Player {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  age!: number;

  @Column()
  team!: string;

  @Column({ default: true })
  isActive!: boolean;
}
