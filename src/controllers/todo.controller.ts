import type { Request, Response } from 'express'

import type { CreateTodoDto, UpdateTodoDto } from '../types/todo.type'

import * as todosService from '../services/todo.service'

export function create(req: Request, res: Response) {
  const createTodoDto = req.body as CreateTodoDto

  const todo = todosService.create(createTodoDto)
  return res.status(201).json(todo)
}

export function findAll(_req: Request, res: Response) {
  return res.json(todosService.findAll())
}

export function findOne(req: Request, res: Response) {
  const { id } = req.params

  return res.json(todosService.findOne(Number(id)))
}

export function update(req: Request, res: Response) {
  const { id } = req.params
  const updateTodoDto = req.body as UpdateTodoDto

  const todo = todosService.update(Number(id), updateTodoDto)
  return res.json(todo)
}

export function remove(req: Request, res: Response) {
  const { id } = req.params

  return res.json(todosService.remove(Number(id)))
}
