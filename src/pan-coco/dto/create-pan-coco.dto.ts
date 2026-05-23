import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreatePanCocoDto {
    @IsNotEmpty()
    @IsString()
    fullName: string;

    @IsOptional()
    @IsString()
    description: string;

    @IsNotEmpty()
    @IsString()
    price: string;
}