import type { CreateTodoDto, Todo, UpdateTodoDto } from '../types/todo.type'

const todos: Todo[] = [
  { id: 1, title: 'Todo 1' },
  { id: 2, title: 'Todo 2' },
  { id: 3, title: 'Todo 3' },
]

export function create(createTodoDto: CreateTodoDto) {
  const newTodo: Todo = { id: Date.now(), ...createTodoDto }
  todos.push(newTodo)

  return newTodo
}

export function findAll() {
  return todos
}

export function findOne(id: number) {
  const todo = todos.find((item) => item.id === id)
  if (!todo) return undefined

  return todo
}

export function update(id: number, updateTodoDto: UpdateTodoDto) {
  const todo = findOne(id)
  if (!todo) return undefined

  Object.assign(todo, updateTodoDto)
  return todo
}

export function remove(id: number) {
  const index = todos.findIndex((item) => item.id === id)
  if (index === -1) return undefined

  const [removedTodo] = todos.splice(index, 1)
  return removedTodo
}
