import type { Express } from 'express'

import express from 'express'

import appRouter from './routes/app.route'
import todoRouter from './routes/todo.route'

const app: Express = express()
const port = 3000

app.use(express.json())

app.use(appRouter)
app.use(todoRouter)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
