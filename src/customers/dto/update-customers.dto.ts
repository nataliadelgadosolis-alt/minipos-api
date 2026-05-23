import { PartialType } from '@nestjs/mapped-types';
import { CreateCustomerDto } from './create-customers.dto';

export class UpdateCustomersDto extends PartialType(CreateCustomerDto) 
{ }