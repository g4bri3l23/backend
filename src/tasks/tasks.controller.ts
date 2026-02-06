import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
} from '@nestjs/common';

@Controller('/tasks')
export class TaskController {
  @Get()
  getAllTasks() {
    return [1, 2, 3];
  }

  @Get(':id')
  getTask(@Param('id') id: number) {
    return id;
  }

  @Post()
  createTask(@Body() body: any) {
    return body;
  }

  @Put(':id')
  updateTask(@Param('id') id: number, @Body() body: any) {
    return body;
  }

  @Delete(':id')
  deleteTask(@Param('id') id: number) {
    return true;
  }
}
