import { Injectable } from '@nestjs/common'

@Injectable() // dependency
export class AppService {
  getHello(): string {
    return 'Hello World!'
  }
}
