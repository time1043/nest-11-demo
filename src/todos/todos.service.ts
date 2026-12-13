import { Injectable } from '@nestjs/common'
import type { CreateTodoDto, Todo, UpdateTodoDto } from './todo.type'

@Injectable()
export class TodosService {
  private todos: Todo[] = [
    { id: 1, title: 'Todo 1' },
    { id: 2, title: 'Todo 2' },
    { id: 3, title: 'Todo 3' },
  ]

  create(createTodoDto: CreateTodoDto) {
    const newTodo: Todo = { id: Date.now(), ...createTodoDto }
    this.todos.push(newTodo)

    return newTodo
  }

  findAll() {
    return this.todos
  }

  findOne(id: number) {
    const todo = this.todos.find((item) => item.id === id)
    if (!todo) return undefined

    return todo
  }

  update(id: number, updateTodoDto: UpdateTodoDto) {
    const todo = this.findOne(id)
    if (!todo) return undefined

    Object.assign(todo, updateTodoDto)
    return todo
  }

  remove(id: number) {
    const index = this.todos.findIndex((item) => item.id === id)
    if (index === -1) return undefined

    const [removedTodo] = this.todos.splice(index, 1)
    return removedTodo
  }
}
