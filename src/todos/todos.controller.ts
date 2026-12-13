import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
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
  findOne(@Param('id') id: number, @Res({ passthrough: true }) res: Response) {
    const todo = this.todosService.findOne(Number(id))
    if (!todo) {
      res.status(HttpStatus.NOT_FOUND)
      return { message: `Todo with ID #${id} not found` }
    }

    return todo
  }

  @Patch(':id')
  update(
    @Param('id') id: number,
    @Body() updateTodoDto: UpdateTodoDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const todo = this.todosService.update(Number(id), updateTodoDto)
    if (!todo) {
      res.status(HttpStatus.NOT_FOUND)
      return { message: `Todo with ID #${id} not found` }
    }

    return todo
  }

  @Delete(':id')
  deleteTodo(
    @Param('id') id: number,
    @Res({ passthrough: true }) res: Response,
  ) {
    const todo = this.todosService.remove(Number(id))
    if (!todo) {
      res.status(HttpStatus.NOT_FOUND)
      return { message: `Todo with ID #${id} not found` }
    }

    return todo
  }
}
