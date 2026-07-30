import { CreateUserDto } from "./dto/create-user.dto";
import { UserModel } from "./user.model";

export class UserRepository {

    async findAll() {
        return await UserModel.find();
    }

    async findById(id: string) {
        return await UserModel.findById(id);
    }

    async create(createUserDto: CreateUserDto) {

        const user = await UserModel.create(createUserDto);

        if (!user) {
            throw new Error("Failed to create user");
        }

        return user;
    }

    async update(id: string, payload: Partial<CreateUserDto>) {

        return await UserModel.findByIdAndUpdate(
            id,
            payload,
            {
                new: true,
                runValidators: true
            }
        );
    }

    async delete(id: string) {

        return await UserModel.findByIdAndDelete(id);
    }
}