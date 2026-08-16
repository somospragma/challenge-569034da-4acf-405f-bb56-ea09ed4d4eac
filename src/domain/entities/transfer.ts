import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Transfer {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  fromAccount: string;

  @Column()
  toAccount: string;

  @Column('decimal')
  amount: number;

  @Column()
  timestamp: Date;
}
