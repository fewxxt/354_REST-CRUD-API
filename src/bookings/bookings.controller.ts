import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { BookingsService } from './bookings.service.js';
import { BookingRoom } from './bookings.data.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';

const MAX_LIMIT = 50;
const ALLOWED_ROOMS: BookingRoom[] = ['R301', 'R302', 'R401', 'R402'];
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function isValidDateString(value: string): boolean {
  if (!DATE_REGEX.test(value)) {
    return false;
  }
  const [yearStr, monthStr, dayStr] = value.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);

  const parsed = new Date(Date.UTC(year, month - 1, day));
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

@Controller({ path: 'bookings', version: '1' })
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) { }

  @Get()
  findAll(
    @Query('room') room?: string,
    @Query('date') date?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }

    if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > MAX_LIMIT) {
      throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
    }

    if (room !== undefined && !ALLOWED_ROOMS.includes(room as BookingRoom)) {
      throw new BadRequestException(
        `room ต้องเป็นหนึ่งในค่าต่อไปนี้: ${ALLOWED_ROOMS.join(', ')}`,
      );
    }

    if (date !== undefined && !isValidDateString(date)) {
      throw new BadRequestException('date ต้องอยู่ในรูปแบบ YYYY-MM-DD');
    }

    return this.bookingsService.findAll(
      room as BookingRoom | undefined,
      date,
      pageNumber,
      limitNumber,
    );
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.bookingsService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateBookingDto) {
    this.validatePayload(dto, false);
    return this.bookingsService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBookingDto) {
    if (!dto || Object.keys(dto).length === 0) {
      throw new BadRequestException('ต้องส่งข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล');
    }
    this.validatePayload(dto, true);
    return this.bookingsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.bookingsService.remove(id);
  }

  private validatePayload(
    dto: Partial<CreateBookingDto>,
    isPartial: boolean,
  ): void {
    if (!isPartial || dto.room !== undefined) {
      if (!dto.room || !ALLOWED_ROOMS.includes(dto.room)) {
        throw new BadRequestException(
          `room ต้องเป็นหนึ่งในค่าต่อไปนี้: ${ALLOWED_ROOMS.join(', ')}`,
        );
      }
    }

    if (!isPartial || dto.bookedBy !== undefined) {
      if (
        typeof dto.bookedBy !== 'string' ||
        dto.bookedBy.trim().length < 1 ||
        dto.bookedBy.trim().length > 80
      ) {
        throw new BadRequestException('bookedBy ต้องเป็นข้อความความยาว 1 ถึง 80 อักขระ');
      }
    }

    if (!isPartial || dto.date !== undefined) {
      if (typeof dto.date !== 'string' || !isValidDateString(dto.date)) {
        throw new BadRequestException('date ต้องอยู่ในรูปแบบ YYYY-MM-DD');
      }
    }

    if (!isPartial || dto.startHour !== undefined) {
      if (
        typeof dto.startHour !== 'number' ||
        !Number.isInteger(dto.startHour) ||
        dto.startHour < 8 ||
        dto.startHour > 18
      ) {
        throw new BadRequestException('startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18');
      }
    }

    if (!isPartial || dto.hours !== undefined) {
      if (
        typeof dto.hours !== 'number' ||
        !Number.isInteger(dto.hours) ||
        dto.hours < 1 ||
        dto.hours > 4
      ) {
        throw new BadRequestException('hours ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 4');
      }
    }
  }
}