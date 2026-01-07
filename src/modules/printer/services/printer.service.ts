import { Injectable, Logger } from '@nestjs/common';
import * as escpos from 'escpos';
import * as path from 'path';
import { PrintReceiptDto } from '../dto/print-receipt.dto';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const Network = require('escpos-network');

@Injectable()
export class PrinterService {
  private readonly logger = new Logger(PrinterService.name);

  async printReceipt(data: PrintReceiptDto) {
    const ip = data.ip || process.env.PRINTER_IP || '192.168.123.100';
    const port = data.port || parseInt(process.env.PRINTER_PORT) || 9100;

    this.logger.log(`Attempting to connect to printer at ${ip}:${port}`);

    const device = new Network(ip, port);
    const printer = new escpos.Printer(device);

    return new Promise((resolve, reject) => {
      this.logger.log('Opening device connection...');

      const timeout = setTimeout(() => {
        this.logger.error(`Connection timed out after 5 seconds at ${ip}:${port}`);
        reject(new Error('Printer connection timed out'));
      }, 5000);

      device.open(async (error) => {
        clearTimeout(timeout);
        if (error) {
          this.logger.error(`Connection failed: ${error.message}`);
          return reject(error);
        }

        this.logger.log('Connection established. Starting rich print job...');

        try {
          const now = new Date();
          const dateStr = now.toLocaleDateString('en-GB');
          const timeStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

          const LINE_WIDTH = 42;

          // Helper for "flex justify-between" look
          const justifyBetween = (left: string, right: string) => {
            const leftStr = String(left);
            const rightStr = String(right);
            const spaceCount = LINE_WIDTH - (leftStr.length + rightStr.length);
            return leftStr + ' '.repeat(Math.max(0, spaceCount)) + rightStr;
          };

          // Helper to pad strings for the 3-column table
          const formatRow = (name: string, qty: string, price: string) => {
            const nameCol = name.substring(0, 18).padEnd(20);
            const qtyCol = qty.padStart(3).padEnd(6);
            const priceCol = price.padStart(16);
            return `${nameCol}${qtyCol}${priceCol}`;
          };

          printer.font('a').align('ct').size(1, 1);

          // LOGO
          try {
            const logoPath = path.join(process.cwd(), 'logo.png');
            this.logger.log(`Loading logo from: ${logoPath}`);

            const escposImage = await new Promise((res, rej) => {
              escpos.Image.load(logoPath, (image) => {
                if (image) res(image);
                else rej(new Error('Image load returned null'));
              });
            });

            this.logger.log('Logo loaded, sending to printer...');
            await printer.align('ct').raster(escposImage as any);
          } catch (e) {
            this.logger.warn(`Logo printing skipped: ${e.message}`);
          }

          // CENTER ALIGN EVERYTHING
          printer.align('ct');

          // HEADER
          printer.style('b').size(1, 1).text('AUTODECO CENTRE');
          printer.style('normal').size(0, 0);
          printer.text('Motorcycle Sales & Services');
          printer.text('Pece Vanguard, Commercial Road');
          printer.text('Tel: 0775246973 / +256757044538');
          printer.text('lubzevans@gmail.com');
          printer.text('==========================================');

          // RECEIPT INFO
          printer.text(justifyBetween('RECEIPT:', data.saleNumber));
          printer.text(justifyBetween('DATE:', dateStr));
          printer.text(justifyBetween('TIME:', timeStr));
          printer.text('------------------------------------------');

          // CUSTOMER INFO
          printer.text(justifyBetween('CUSTOMER:', data.customerName.toUpperCase()));
          if (data.customerPhone) {
            printer.text(justifyBetween('PHONE:', data.customerPhone));
          }
          printer.text(justifyBetween('SOLD BY:', data.soldByName.toUpperCase()));
          printer.text('==========================================');

          // TABLE HEADER
          printer.style('b').text(formatRow('Description', 'Qty', 'Amount'));
          printer.style('normal').text('------------------------------------------');

          // ITEMS
          data.items.forEach((item) => {
            const amount = (parseInt(item.price) * item.qty).toLocaleString();
            printer.text(formatRow(item.name, item.qty.toString(), amount));
          });

          // TOTALS
          printer.text('==========================================');
          printer.align('rt').style('b').size(0, 0).text(`TOTAL AMOUNT: UGX ${parseInt(data.total).toLocaleString()}`);

          // FOOTER
          printer.align('ct').size(0, 0);
          printer.text('\n'); // Top space
          printer.style('b').text(`THANK YOU ${data.customerName.toUpperCase()}!`);
          printer.style('normal').text('\n'); // Bottom space
          printer.text('Quality motorcycles and parts you can trust.');
          printer.text('------------------------------------------');
          printer.text('Generated by AutoDeco Centre POS v2.0');

          printer.feed(3);
          printer.cut();
          printer.close();

          this.logger.log('Rich receipt printed successfully!');
          resolve({ success: true });
        } catch (err) {
          this.logger.error(`Print logic error: ${err.message}`);
          reject(err);
        }
      });
    });
  }
}
