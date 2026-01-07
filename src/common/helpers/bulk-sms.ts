import { Injectable } from '@nestjs/common';

import { ConfigService } from '@nestjs/config';

@Injectable()
export class BulkSms {
  constructor(private configService: ConfigService) {}

  async send(to: string[], content) {
    const credentials = {
      apiKey: this.configService.get('AFRICASTALKING_API_KEY'),
      username: this.configService.get('AFRICASTALKING_USERNAME'),
    };
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const AfricasTalking = require('africastalking')(credentials);
    const sms = AfricasTalking.SMS;
    try {
      const res = await sms.send({
        to: to.join(','),
        message: content,
        // from: credentials.username
      });
      console.log('sms sent res >>', res);
      return res;
    } catch (e) {
      console.log('err sending sms >>', e);
    }
    return false;
  }
}
