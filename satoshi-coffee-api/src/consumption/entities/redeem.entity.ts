// backend/src/redeem/entities/redeem.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  JoinColumn,
} from "typeorm";
import { User } from "../../users/entities/user.entity";

@Entity()
export class Redeem {
  @PrimaryGeneratedColumn("uuid", { primaryKeyConstraintName: 'pk_redeem_id' })
  id: string;

  @ManyToOne(() => User, { eager: true })
  @JoinColumn({
        name: 'user_id',
        foreignKeyConstraintName: 'fk_redeem_user_id',
  })
  user: User;

  @Column()
  drinksRedeemed: number; // how many drinks were exchanged

  @Column({ type: "decimal", precision: 18, scale: 6 })
  tokensMinted: number; // how many CoffeeCoins given

  @Column({ nullable: true })
  txHash?: string; // on-chain tx hash (filled after mint success)

  @CreateDateColumn()
  createdAt: Date;
}
