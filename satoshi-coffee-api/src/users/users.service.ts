import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { UpdateUserDto } from './dto/update-user.dto';
import { LinkWalletDto } from './dto/link-wallet.dto';

@Injectable()
export class UsersService {
    constructor(
    @InjectRepository(User)
    private usersRepo: Repository<User>,
  ) {}

  async findByUsername(email: string): Promise<User | null> {
    return this.usersRepo.findOne({ where: { email } });
  }

  async create(email: string, password: string): Promise<User> {
    const hashed = await bcrypt.hash(password, 10);
    const user = this.usersRepo.create({ email, password: hashed });
    return this.usersRepo.save(user);
  }

  async findById(id: string): Promise<User> {
    const user = await this.usersRepo.findOne({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async updateUser(id: string, dto: UpdateUserDto): Promise<User> {
    const user = await this.findById(id);

    if (dto.email && dto.email !== user.email) {
      const emailExists = await this.usersRepo.findOne({ where: { email: dto.email } });
      if (emailExists) throw new ConflictException('Email already in use');
    }

    Object.assign(user, dto);
    return await this.usersRepo.save(user);
  }

  async linkWallet(id: string, dto: LinkWalletDto): Promise<User> {
    const existing = await this.usersRepo.findOne({
      where: { walletAddress: dto.walletAddress },
    });

    if (existing && existing.id !== id) {
      throw new ConflictException('Wallet already linked to another account');
    }

    const user = await this.findById(id);
    user.walletAddress = dto.walletAddress;

    return await this.usersRepo.save(user);
  }

  async unlinkWallet(id: string): Promise<User> {
    const user = await this.findById(id);
    user.walletAddress = null

    return await this.usersRepo.save(user);
  }

}
