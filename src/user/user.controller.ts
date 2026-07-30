import { Request, Response } from "express";
import { UserService } from "./user.service";
import { CreateUserDto } from "./dto/create-user.dto";

const userService = new UserService();

export class UserController {

    getUsers = (req: Request, res: Response): void => {

        const users = userService.getUsers();

        res.status(200).json(users);
    };

    getUserById = (req: Request, res: Response): void => {

        const id = String(req.params.id);

        const user = userService.getUserById(id);

        if (!user) {
            res.status(404).json({
                success: false,
                message: "User not found"
            });
            return;
        }

        res.status(200).json(user);
    };

    createUser = async (req: Request, res: Response): Promise<void> => {

            const createUserDto: CreateUserDto = req.body;

            const user = await userService.createUser(createUserDto);

            res.status(201).json({
                success: true,
                data: user
            });

    };
}