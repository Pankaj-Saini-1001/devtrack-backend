import { CreateUserDto } from "./dto/create-user.dto";
import { User } from "./model/user.model";

export class UserRepository {

    private users: User[] = [];
    private currentId = 1;

    findAll(): User[] {
        return this.users;
    }

    findById(id: number): User | undefined {
        return this.users.find(user => user.id === id);
    }

    create(createUserDto: CreateUserDto): User {

        const user: User = {
            id: this.currentId++,
            ...createUserDto
        };

        this.users.push(user);

        return user;
    }
}