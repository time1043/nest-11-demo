import { Router } from 'express'

import { create, findAll, findOne, remove, update } from '../controllers/todo.controller'

const todoRouter = Router()

todoRouter.route('/todos').get(findAll).post(create)
todoRouter.route('/todos/:id').get(findOne).delete(remove).patch(update)

export default todoRouter
