import { Controller, Post } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../db/prisma.service';
import { Role } from '../generated/prisma/client';

@Controller('dev')
export class DevController {
  constructor(private readonly prisma: PrismaService) {}

  @Post('seed')
  async seed() {
    const adminEmail = 'admin@test.com';
    const userEmail = 'user@test.com';

    const adminPassword = 'admin123';
    const userPassword = 'user123';

    const admin = await this.prisma.user.upsert({
      where: { email: adminEmail },
      update: {},
      create: {
        email: adminEmail,
        password: await bcrypt.hash(adminPassword, 10),
        role: Role.ADMIN,
      },
    });

    const user = await this.prisma.user.upsert({
      where: { email: userEmail },
      update: {},
      create: {
        email: userEmail,
        password: await bcrypt.hash(userPassword, 10),
        role: Role.USER,
      },
    });

    const products = await this.prisma.product.findMany();

    if (products.length === 0) {
      await this.prisma.product.createMany({
        data: [
          {
            name: 'Chocolate Cake',
            description: 'Dark chocolate cake',
            price: 15.99,
            stock: 20,
          },
          {
            name: 'Vanilla Cupcake',
            description: 'Vanilla cupcake with cream',
            price: 4.5,
            stock: 50,
          },
          {
            name: 'Cheesecake',
            description: 'Classic cheesecake',
            price: 12,
            stock: 15,
          },
          {
            name: 'Croissant',
            description: 'French butter croissant',
            price: 3.2,
            stock: 30,
          },
          {
            name: 'Macaron Box',
            description: 'Box of 6 macarons',
            price: 18,
            stock: 10,
          },
        ],
      });
    }

    const allProducts = await this.prisma.product.findMany();

    const ordersCount = await this.prisma.order.count();

    if (ordersCount === 0) {
      await this.prisma.$transaction(async (tx) => {
        await tx.order.create({
          data: {
            userId: user.id,
            items: {
              create: [
                { productId: allProducts[0].id, quantity: 2 },
                { productId: allProducts[1].id, quantity: 3 },
              ],
            },
          },
        });

        await tx.product.update({
          where: { id: allProducts[0].id },
          data: { stock: { decrement: 2 } },
        });

        await tx.product.update({
          where: { id: allProducts[1].id },
          data: { stock: { decrement: 3 } },
        });
      });

      await this.prisma.$transaction(async (tx) => {
        await tx.order.create({
          data: {
            userId: user.id,
            items: {
              create: [{ productId: allProducts[2].id, quantity: 1 }],
            },
          },
        });

        await tx.product.update({
          where: { id: allProducts[2].id },
          data: { stock: { decrement: 1 } },
        });
      });

      await this.prisma.$transaction(async (tx) => {
        await tx.order.create({
          data: {
            userId: user.id,
            items: {
              create: [
                { productId: allProducts[3].id, quantity: 4 },
                { productId: allProducts[4].id, quantity: 1 },
              ],
            },
          },
        });

        await tx.product.update({
          where: { id: allProducts[3].id },
          data: { stock: { decrement: 4 } },
        });

        await tx.product.update({
          where: { id: allProducts[4].id },
          data: { stock: { decrement: 1 } },
        });
      });
    }

    return {
      message: 'Database seeded successfully',
      users: {
        admin: { email: adminEmail, password: adminPassword },
        user: { email: userEmail, password: userPassword },
      },
      products: 5,
      orders: 3,
    };
  }
}
