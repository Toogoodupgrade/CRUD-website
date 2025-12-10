import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
@Entity()
export class User {
    @PrimaryGeneratedColumn()
    user_id: number;
    @Column({ length: 100 })
    first_name: string;
    @Column({ length: 100 })
    last_name: string;
    @Column({ length: 100 })
    password: string;
    @Column({ length: 100 })
    house_no: string;
    @Column({ length: 120 })
    province: string;
    @Column({ length: 120 })
    district: string;
    @Column({ length: 120 })
    subdistrict: string;
    @Column("int")
    postcode: number;
    @Column({ length: 120 })
    road: string;
    @Column({ length: 120 })
    role: string;
}