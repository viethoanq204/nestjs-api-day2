import { IsEmail, IsNotEmpty, MaxLength, MinLength } from "class-validator";

export class CreateUserDto {

    @IsNotEmpty({ message: "username không được để trống" })
    @MinLength(5, { message: "username phải từ 5-50 kí tự" })
    @MaxLength(50, { message: "username phải từ 5-50 kí tự" })
    username: string;

    @IsNotEmpty({ message: "password không được để trống" })
    @MinLength(3, { message: "password phải từ 3 kí tự" })
    password: string;

    @IsNotEmpty({ message: "name không được để trống" })
    name: string;
}
