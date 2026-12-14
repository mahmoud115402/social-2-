import { NextFunction, Request, Response } from "express";
import {  UserModel} from "../../DB/models/user.model";
import { AppError } from "../../common/utils/globalErrorHandling";
import { UserRepositor } from "../../DB/repositories/user.repositories";
import { S3Service } from "../../service/s3.service";
import jwt from "jsonwebtoken";

class UserService {

    private readonly userModel = UserModel
    private readonly s3Service = new S3Service()
  private readonly _userRepo = new UserRepositor() ;
  constructor() {}
  
    signIn = async (req: Request, res: Response, next: NextFunction) => {

        let { email, password } = req.body


        const emailExist = await this._userRepo.findOne({ email } as any)
        if (!emailExist) throw new AppError("email not exist", 400)


        const token = jwt.sign({ id: emailExist._id }, "ahmed@123")

        res.status(200).json({ message: "done", token })

    }
}

export default new UserService();
