import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Res,
} from '@nestjs/common'
import type { Response } from 'express'
import { CreateTodoDto } from './dto/create-todo.dto'
import { UpdateTodoDto } from './dto/update-todo.dto'
import { TodosService } from './todos.service'

@Controller('todos')
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createTodoDto: CreateTodoDto) {
    const todo = this.todosService.create(createTodoDto)
    return todo
  }

  @Get()
  findAll() {
    return this.todosService.findAll()
  }

  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @Res({ passthrough: true }) res: Response,
  ) {
    const todo = this.todosService.findOne(id)
    if (!todo) {
      res.status(HttpStatus.NOT_FOUND)
      return { message: `Todo with ID #${id} not found` }
    }

    return todo
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTodoDto: UpdateTodoDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const todo = this.todosService.update(id, updateTodoDto)
    if (!todo) {
      res.status(HttpStatus.NOT_FOUND)
      return { message: `Todo with ID #${id} not found` }
    }

    return todo
  }

  @Delete(':id')
  deleteTodo(
    @Param('id', ParseIntPipe) id: number,
    @Res({ passthrough: true }) res: Response,
  ) {
    const todo = this.todosService.remove(id)
    if (!todo) {
      res.status(HttpStatus.NOT_FOUND)
      return { message: `Todo with ID #${id} not found` }
    }

    return todo
  }
}
