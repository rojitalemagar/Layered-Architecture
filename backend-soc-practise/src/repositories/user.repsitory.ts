
import { User } from '../types/user.types';

export class UserRepository {
  private users: User[];

  constructor() {
    this.users = [
      { id: '1', name: 'Alice Smith', email: 'alice@example.com' },
      { id: '2', name: 'Bob Johnson', email: 'bob@example.com' },
      { id: '3', name: 'Charlie Brown', email: 'charlie@example.com' }
    ];
  }

  findAll(): User[] {
    return this.users;
  }

  findById(id: string): User | undefined {
    return this.users.find(user => user.id === id);
  }

  create(user: User): User {
    this.users.push(user);
    return user;
  }

  update(id: string, update: Partial<User>): User | undefined {
    const user = this.findById(id);
    if (!user) return undefined;
    Object.assign(user, update);
    return user;
  }

  delete(id: string): boolean {
    const index = this.users.findIndex(user => user.id === id);
    if (index === -1) return false;
    this.users.splice(index, 1);
    return true;
  }
}