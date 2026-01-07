import { Injectable } from '@nestjs/common';
import { v2 as cloudinary } from 'cloudinary';
import { ConfigService } from '@nestjs/config';
import * as streamifier from 'streamifier';

@Injectable()
export class Cloudinary {
	constructor(private configService: ConfigService) {
		cloudinary.config({
			cloud_name: this.configService.get<string>('CLOUDINARY_CLOUD_NAME') || 'dgfsgfzee',
			api_key: this.configService.get<string>('CLOUDINARY_API_KEY') || '473494919472957',
			api_secret: this.configService.get<string>('CLOUDINARY_API_SECRET') || 'pDT2JGJk9ByvkUrOi4y2dP35v_0',
		});
	}

	uploadImage(file: Express.Multer.File, folder: string = 'branches'): Promise<any> {
		return new Promise((resolve, reject) => {
			const uploadStream = cloudinary.uploader.upload_stream(
				{ folder },
				(error, result) => {
					if (error) return reject(error);
					resolve(result);
				},
			);
			streamifier.createReadStream(file.buffer).pipe(uploadStream);
		});
	}
}
