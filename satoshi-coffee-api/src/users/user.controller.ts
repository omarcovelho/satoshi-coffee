import {
  Controller,
  Get,
  Patch,
  Body,
  Param,
  UseGuards,
  Req,
  Delete,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { LinkWalletDto } from './dto/link-wallet.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt.guart';

@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  async getProfile(@Req() req) {
    return this.usersService.findById(req.user.id);
  }

  @Patch()
  async updateUser(@Req() req, @Body() dto: UpdateUserDto) {
    return this.usersService.updateUser(req.user.id, dto);
  }

  @Patch('wallet')
  async linkWallet(@Req() req, @Body() dto: LinkWalletDto) {
    return this.usersService.linkWallet(req.user.id, dto);
  }

  @Delete('wallet')
  async unlinkWallet(@Req() req) {
    return this.usersService.unlinkWallet(req.user.id);
  }
}
