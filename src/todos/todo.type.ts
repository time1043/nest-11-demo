export interface Todo {
  id: number
  title: string
}

export interface CreateTodoDto {
  title: string
}

export interface UpdateTodoDto {
  title?: string
}
