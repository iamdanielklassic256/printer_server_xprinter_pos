import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import * as Joi from 'joi';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { PrinterModule } from './modules/printer/printer.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      validationSchema: Joi.object({
        NODE_ENV: Joi.string().default('development'),
        DB_URL: Joi.string().required(),
        DB_SSL: Joi.boolean().default(false),
        JWT_SECRET: Joi.string().required(),
        PRINTER_IP: Joi.string().default('192.168.123.1'),
        PRINTER_PORT: Joi.number().default(9100),
      }),
    }),

    // -- P
    PrinterModule,

    ScheduleModule.forRoot(),

  ],
  controllers: [AppController],
  providers: [AppService],
  exports: [AppService],
})
export class AppModule { }
