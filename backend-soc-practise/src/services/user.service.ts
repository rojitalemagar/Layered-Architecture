import { UserRepository } from '../repositories/user.repsitory';
import { CreateUserDto, UpdateUserDto } from '../dtos/user.dto';
import { User } from '../types/user.types';
import { v4 as uuidv4 } from 'uuid';

export class UserService {
  constructor(private userRepository: UserRepository) {}

  getAllUsers(): User[] {
    return this.userRepository.findAll();
  }

  getUserById(id: string): User | undefined {
    return this.userRepository.findById(id);
  }

  createUser(dto: CreateUserDto): User {
    const user: User = { id: uuidv4(), ...dto };
    return this.userRepository.create(user);
  }

  updateUser(id: string, dto: UpdateUserDto): User | undefined {
    return this.userRepository.update(id, dto);
  }

  deleteUser(id: string): boolean {
    return this.userRepository.delete(id);
  }
}