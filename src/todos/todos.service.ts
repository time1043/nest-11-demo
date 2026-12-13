import { Injectable } from '@nestjs/common'
import { CreateTodoDto } from './dto/create-todo.dto'
import { UpdateTodoDto } from './dto/update-todo.dto'
import { Todo } from './entities/todo.entity'

@Injectable()
export class TodosService {
  private todos: Todo[] = [
    { id: 1, title: 'Todo 1', content: 'Content 1', isCompleted: false },
    { id: 2, title: 'Todo 2', content: 'Content 2', isCompleted: true },
    { id: 3, title: 'Todo 3', content: 'Content 3', isCompleted: false },
  ]

  create(createTodoDto: CreateTodoDto) {
    const newTodo: Todo = {
      id: Date.now(),
      ...createTodoDto,
      isCompleted: false,
    }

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
