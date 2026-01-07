import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNumber, IsString, ValidateNested, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

class ReceiptItemDto {
	@ApiProperty({ example: 'Brake Pad' })
	@IsString()
	name: string;

	@ApiProperty({ example: 2 })
	@IsNumber()
	qty: number;

	@ApiProperty({ example: '15000' })
	@IsString()
	price: string;
}

export class PrintReceiptDto {
	@ApiProperty({ example: 'SALE-123' })
	@IsString()
	saleNumber: string;

	@ApiProperty({ example: 'PAID' })
	@IsString()
	paymentStatus: string;

	@ApiProperty({ example: 'John Doe' })
	@IsString()
	customerName: string;

	@ApiProperty({ example: '+256 700 000 000', required: false })
	@IsString()
	@IsOptional()
	customerPhone?: string;

	@ApiProperty({ example: 'Admin User' })
	@IsString()
	soldByName: string;

	@ApiProperty({ type: [ReceiptItemDto] })
	@IsArray()
	@ValidateNested({ each: true })
	@Type(() => ReceiptItemDto)
	items: ReceiptItemDto[];

	@ApiProperty({ example: '45000' })
	@IsString()
	total: string;

	@ApiProperty({ example: '192.168.123.100', description: 'Printer IP address', required: false })
	@IsString()
	@IsOptional()
	ip?: string;

	@ApiProperty({ example: 9100, description: 'Printer Port', default: 9100, required: false })
	@IsNumber()
	@IsOptional()
	port?: number;
}
