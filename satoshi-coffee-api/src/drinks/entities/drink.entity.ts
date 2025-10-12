import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity('drink')
export class Drink {
  @PrimaryGeneratedColumn('uuid', { primaryKeyConstraintName: 'pk_drink_id' })
  id: string;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column()
  caffeineMg: number;

  @Column({ type: 'text' })
  image: string | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp with time zone' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp with time zone' })
  updatedAt: Date;
}
