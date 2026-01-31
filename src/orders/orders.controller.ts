import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { JwtAuthGuard } from '../auth/jwt.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@UseGuards(JwtAuthGuard)
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  create(@CurrentUser() user: { sub: number }, @Body() dto: CreateOrderDto) {
    return this.ordersService.create(user.sub, dto.items);
  }

  @Get()
  getMyOrders(@CurrentUser() user: { sub: number }) {
    return this.ordersService.findAllByUser(user.sub);
  }

  @Get(':id')
  getOne(@CurrentUser() user: { sub: number }, @Param('id') id: string) {
    return this.ordersService.findOne(user.sub, Number(id));
  }
}
