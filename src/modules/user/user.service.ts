import { Injectable } from "@nestjs/common"
import type { CreateUserDto } from "./dto/create-user.dto"

@Injectable()
export class UserService {
  private users: any[] = []

  create(createUserDto: CreateUserDto) {
    const user = {
      id: this.users.length + 1,
      ...createUserDto,
      createdAt: new Date(),
    }
    this.users.push(user)
    return user
  }

  findAll() {
    return this.users
  }

  findOne(id: number) {
    return this.users.find((user) => user.id === id)
  }

  update(id: number, updateUserDto: CreateUserDto) {
    const user = this.findOne(id)
    if (user) {
      Object.assign(user, updateUserDto)
    }
    return user
  }

  remove(id: number) {
    const index = this.users.findIndex((user) => user.id === id)
    if (index > -1) {
      return this.users.splice(index, 1)
    }
    return null
  }
}
