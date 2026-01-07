import {
  ClassSerializerInterceptor,
  Controller,
  Get,
  Post,
  UseInterceptors,
  UseGuards,
} from '@nestjs/common';
import { AppService } from './app.service';
import { ApiBearerAuth, ApiOkResponse } from '@nestjs/swagger';

@UseInterceptors(ClassSerializerInterceptor)
@ApiBearerAuth()
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOkResponse()
  helloWorld() {
    return this.appService.getHello();
  }

  // Adding get requests
  @Get('sample')
  sample(): string {
    return 'This is a sample ';
  }
  // adding post requests
  @Post('sample-post')
  samplePost(): string {
    return 'This is a sample post';
  }


}
