import type { Request, Response } from 'express'

import { getHello as getHelloService } from '../services/app.service'

export function getHello(_req: Request, res: Response) {
  return res.send(getHelloService())
}
