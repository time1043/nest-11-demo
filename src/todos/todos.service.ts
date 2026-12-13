import { Injectable, NotFoundException } from '@nestjs/common'
import { CreateTodoDto } from './dto/create-todo.dto'
import { UpdateTodoDto } from './dto/update-todo.dto'
import { Todo } from './entities/todo.entity'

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
    if (!todo) {
      throw new NotFoundException(`Todo with ID #${id} not found`)
    }

    return todo
  }

  update(id: number, updateTodoDto: UpdateTodoDto) {
    const todo = this.findOne(id)

    Object.assign(todo, updateTodoDto)
    return todo
  }

  remove(id: number) {
    this.findOne(id)

    const index = this.todos.findIndex((item) => item.id === id)
    const [removedTodo] = this.todos.splice(index, 1)
    return removedTodo
  }
}
