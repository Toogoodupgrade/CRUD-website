import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
@Entity()
export class Product {
    @PrimaryGeneratedColumn()
    product_id: number;
    @Column({ length: 120 })
    product_name: string;
    @Column({ length: 120 })
    detail: string;
    @Column({ length: 100 })
    category: string;
    @Column("int", { default: 0 })
    quantity: number;
    @Column('decimal', { precision: 10, scale: 2 })
    price: number;
    @Column({ length: 512 })
    image_url: string;
}