import { UserRepository } from "./user.repository";
import { CreateUserDto } from "./dto/create-user.dto";

export class UserService {

    private userRepository = new UserRepository();

    getUsers() {
        return this.userRepository.findAll();
    }

    getUserById(id: string) {
        return this.userRepository.findById(id);
    }

    async createUser(createUserDto: CreateUserDto) {

        return await this.userRepository.create(createUserDto);
    }
}