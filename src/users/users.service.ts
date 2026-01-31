import { Injectable } from '@nestjs/common';
import { PrismaService } from '../db/prisma.service';
import { Role } from '../generated/prisma/client';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  createUser(email: string, passwordHash: string) {
    return this.prisma.user.create({
      data: {
        email,
        password: passwordHash,
        role: Role.USER,
      },
    });
  }
}
