import { Request, Response } from 'express';
import { UserService } from '../services/user.service';

export class UserController {
  constructor(private userService: UserService) {}

  getAll = (req: Request, res: Response) => {
    res.json(this.userService.getAllUsers());
  };

  getById = (req: Request, res: Response) => {
    const user = this.userService.getUserById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  };

  create = (req: Request, res: Response) => {
    const user = this.userService.createUser(req.body);
    res.status(201).json(user);
  };

  update = (req: Request, res: Response) => {
    const user = this.userService.updateUser(req.params.id, req.body);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  };

  delete = (req: Request, res: Response) => {
    const success = this.userService.deleteUser(req.params.id);
    if (!success) return res.status(404).json({ message: 'User not found' });
    res.status(204).send();
  };
}