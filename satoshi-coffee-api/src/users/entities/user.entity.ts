import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, Unique, UpdateDateColumn } from "typeorm";
import { Exclude } from 'class-transformer';

@Entity('user')
@Unique('UQ_user_email', ['email']) 
@Unique('UQ_wallet_address', ['walletAddress']) 
export class User {

  @PrimaryGeneratedColumn('uuid', { primaryKeyConstraintName: 'pk_user_id' })
  id: string;

  @Column({type: 'varchar'})
  email: string;

  @Column({ nullable: true })
  name?: string;

  @Column({ type: 'varchar', nullable: true, unique: true })
  walletAddress?: string | null;

  @Column()
  @Exclude()
  password: string;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp with time zone' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp with time zone' })
  updatedAt: Date;
}