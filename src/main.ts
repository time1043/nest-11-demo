import type { Express } from 'express'

import express from 'express'

import appRouter from './routes/app.route'

const app: Express = express()
const port = 3000

app.use(appRouter)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
