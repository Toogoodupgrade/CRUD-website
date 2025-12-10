import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
@Entity()
export class Orders {
    @PrimaryGeneratedColumn()
    order_id: number;
    @Column("int")
    user_id: number;
    @Column("int")
    product_id: number;
    @Column("int")
    quantity: number;
    @Column("datetime")
    order_date: Date;
    @Column("int", { default: 0 })
    total_price: number;
    @Column({ length: 50 })
    status: string;
}