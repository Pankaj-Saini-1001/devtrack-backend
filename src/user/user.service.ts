import { UserRepository } from "./user.repository";
import { CreateUserDto } from "./dto/create-user.dto";

export class UserService {

    private userRepository = new UserRepository();

    getUsers() {
        return this.userRepository.findAll();
    }

    getUserById(id: number) {
        return this.userRepository.findById(id);
    }

    createUser(createUserDto: CreateUserDto) {
        return this.userRepository.create(createUserDto);
    }
}