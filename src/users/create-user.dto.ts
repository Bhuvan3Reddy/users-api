import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDate, IsEmail, IsNotEmpty, IsString, Length, Matches, MaxDate, MaxLength } from 'class-validator';

const NAME_REGEX = /^[A-Za-z][A-Za-z '-]*$/;

// NOTE: class-validator runs decorators BOTTOM-UP, and main.ts uses stopAtFirstError,
// so the most basic checks (IsNotEmpty / IsString) are placed last to be reported first.
export class CreateUserDto {
  @ApiProperty({ example: 'John', description: 'First name of the user' })
  @Matches(NAME_REGEX, { message: 'fName may only contain letters, spaces, hyphens and apostrophes' })
  @Length(2, 50)
  @IsString()
  @IsNotEmpty()
  fName: string;

  @ApiProperty({ example: 'Doe', description: 'Last name of the user' })
  @Matches(NAME_REGEX, { message: 'lName may only contain letters, spaces, hyphens and apostrophes' })
  @Length(1, 50)
  @IsString()
  @IsNotEmpty()
  lName: string;

  @ApiProperty({ example: 'john.doe@example.com', description: 'Email address of the user' })
  @MaxLength(100)
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ example: '9876543210', description: 'Phone number (10-15 digits, optional leading +)' })
  @Matches(/^\+?[0-9]{10,15}$/, { message: 'phone must be 10-15 digits, optionally starting with +' })
  @IsString()
  @IsNotEmpty()
  phone: string;

  @ApiProperty({ example: '1990-01-01', description: 'Date of birth of the user', type: String, format: 'date' })
  @MaxDate(() => new Date(), { message: 'dob cannot be in the future' })
  @IsDate({ message: 'dob must be a valid date (YYYY-MM-DD)' })
  @IsNotEmpty()
  @Type(() => Date) // "1990-01-01" -> Date object (needs transform: true in ValidationPipe)
  dob: Date;

  @ApiProperty({ example: '123 Main St', description: 'Address of the user' })
  @MaxLength(255)
  @IsString()
  @IsNotEmpty()
  address: string;
}
