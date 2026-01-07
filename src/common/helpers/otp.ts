import { Injectable, NotAcceptableException } from '@nestjs/common';
import { Mailer } from './mailer';
import { ConfigService } from '@nestjs/config';
import { E_OTP_EXPIRED, E_OTP_INCORRECT } from '../constants/exceptions';
import { BulkSms } from './bulk-sms';
import { LoginDto } from '../dto/login.dto';

@Injectable()
export class Otp {
  constructor(
    private configService: ConfigService,
    private bulkSms: BulkSms,
    private mailer: Mailer,
  ) { }

  generate(isAddedOffline = false) {
    const otpExpiresAt = new Date(
      Date.now() + this.configService.get('OTP_VALIDITY_DURATION') * 60000,
    );
    const sixDays = 6 * 24 * 60 * 60 * 1000;

    if (isAddedOffline) otpExpiresAt.setTime(otpExpiresAt.getTime() + sixDays);

    const otp = Math.floor(Math.random() * 90000) + 10000;
    return { otp, otpExpiresAt };
  }

  generateLongOTP() {
    const characters =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let otp = '';

    for (let i = 0; i < 9; i++) {
      otp += characters.charAt(Math.floor(Math.random() * characters.length));
    }

    return otp;
  }

  verify(user: { otp: number; otpExpiresAt: Date }, otp: number) {
    // Verify Otp
    if (user.otp === null || user.otp !== otp)
      throw new NotAcceptableException(E_OTP_INCORRECT);

    // Verify expiration date
    const currentTime = new Date();
    const expirationTime = new Date(user.otpExpiresAt);
    if (currentTime > expirationTime)
      throw new NotAcceptableException(E_OTP_EXPIRED);
    return true;
  }

  async sendToEmail(
    otp: number,
    to: {
      firstName?: string;
      lastName?: string;
      name?: string;
      email: string,

    },
    temporaryPassword?: string
  ) {
    return await this.mailer.send(
      [to.email],
      'Verification Code (OTP)',
      await this.mailer.loadContent('otp', {
        otp,
        to,
        temporaryPassword,
      }),
    );
  }


  async sendLoginCredentials(
    to: string,
    password?: string
  ) {
    return await this.mailer.send(
      [to],
      'BDS System Login Credentials',
      await this.mailer.loadContent('login-credentials', {
        to,
        password,
      }),
    );
  }

  async sendToPhone(otp: number, to: { name?: string; phone: string }) {
    return await this.bulkSms.send(
      [to.phone],
      `Your OTP for the bds App is: ${otp}`,
    );
  }
 
}
