import { Module } from '@nestjs/common';
import { PartnersService } from './partner.service';
import { PartnersController } from './partner.controller';

@Module({
  controllers: [PartnersController],
  providers: [PartnersService],
  exports: [PartnersService],
})
export class PartnersModule { }