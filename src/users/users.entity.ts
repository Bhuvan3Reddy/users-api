import { Entity, PrimaryGeneratedColumn,Column} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('users')
export class User{

    @ApiProperty({ example: '1', description: 'Unique identifier' })
    @PrimaryGeneratedColumn()
    id: number;

    @ApiProperty({ example: 'John', description: 'First name of the user' })
    @Column()
    fName: string;

    @ApiProperty({ example: 'Doe', description: 'Last name of the user' })
    @Column()
    lName: string;

    @ApiProperty({ example: 'john.doe@example.com', description: 'Email address of the user' })
    @Column()
    email: string;

    @ApiProperty({ example: '1234567890', description: 'Phone number of the user' })
    @Column()
    phone: string;

    @ApiProperty({ example: '1990-01-01', description: 'Date of birth of the user' })
    @Column()
    dob: Date;

    @ApiProperty({ example: '123 Main St', description: 'Address of the user' })
    @Column()
    address: string;
}
