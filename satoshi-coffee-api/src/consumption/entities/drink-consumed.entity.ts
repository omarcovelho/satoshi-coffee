import { User } from 'src/users/entities/user.entity';
import {
  Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('drink_consumed')
export class DrinkConsumed {
  @PrimaryGeneratedColumn('uuid', { primaryKeyConstraintName: 'pk_drink_consumed_id' })
  id: string;

  @ManyToOne(() => User, { eager: true })
  @JoinColumn({
    name: 'user_id',
    foreignKeyConstraintName: 'fk_drink_consumed_user_id',
  })
  user: User;

  @Column({ type: 'varchar', length: 100 })
  drinkName: string;

  @Column({ type: 'int' })
  caffeineMg: number;

  @CreateDateColumn({ name: 'consumed_at', type: 'timestamp with time zone' })
  consumedAt: Date;
}
