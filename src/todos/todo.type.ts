export interface Todo {
  id: number
  title: string
  content: string
  isCompleted: boolean
}

export interface CreateTodoDto {
  title: string
  content: string
}

export interface UpdateTodoDto {
  title?: string
  content?: string
  isCompleted?: boolean
}
