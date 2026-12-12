import { Router } from 'express'

import { getHello } from '../controllers/app.controller'

const appRouter = Router()

appRouter.route('/').get(getHello)

export default appRouter
