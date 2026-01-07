import { Injectable } from '@nestjs/common';
import { Mailer } from './mailer';

@Injectable()
export class Mail {
  constructor(private mailer: Mailer) {}

  catch(e) {
    console.log(e);
  }
}
