import { Controller, Delete, Get, Patch, Post, Req, Res } from '@nestjs/common'
import type { Request, Response } from 'express'
import type { CreateTodoDto, UpdateTodoDto } from './todo.type'
import { TodosService } from './todos.service'

@Controller('todos')
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  @Post()
  create(@Req() req: Request, @Res() res: Response) {
    const createTodoDto = req.body as CreateTodoDto

    const todo = this.todosService.create(createTodoDto)
    return res.status(201).json(todo)
  }

  @Get()
  findAll() {
    return this.todosService.findAll()
  }

  @Get(':id')
  findOne(@Req() req: Request, @Res() res: Response) {
    const { id } = req.params

    const todo = this.todosService.findOne(Number(id))
    if (!todo) {
      return res.status(404).json({ message: `Todo with ID #${id} not found` })
    }

    return todo
  }

  @Patch(':id')
  update(@Req() req: Request, @Res() res: Response) {
    const { id } = req.params
    const updateTodoDto = req.body as UpdateTodoDto

    const todo = this.todosService.update(Number(id), updateTodoDto)
    if (!todo) {
      return res.status(404).json({ message: `Todo with ID #${id} not found` })
    }

    return todo
  }

  @Delete(':id')
  deleteTodo(@Req() req: Request, @Res() res: Response) {
    const { id } = req.params

    const todo = this.todosService.remove(Number(id))
    if (!todo) {
      return res.status(404).json({ message: `Todo with ID #${id} not found` })
    }

    return todo
  }
}
