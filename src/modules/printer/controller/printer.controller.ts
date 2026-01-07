import { Controller, Post, Body } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { PrinterService } from '../services/printer.service';
import { PrintReceiptDto } from '../dto/print-receipt.dto';

@ApiTags('printer')
@Controller('printer')
export class PrinterController {
  constructor(private readonly printerService: PrinterService) { }

  @Post('print')
  @ApiOperation({ summary: 'Print a receipt to a network printer' })
  @ApiResponse({ status: 201, description: 'Receipt printed successfully' })
  @ApiResponse({ status: 500, description: 'Printer connection failed' })
  async print(@Body() body: PrintReceiptDto) {
    return await this.printerService.printReceipt(body);
  }
}
