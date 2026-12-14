import { NextFunction, Request, Response } from "express";
import { IUser, UserModel} from "../../DB/models/user.model";
import { AppError } from "../../common/utils/globalErrorHandling";
import { UserRepositor } from "../../DB/repositories/user.repositories";
import { S3Service } from "../../service/s3.service";
import jwt from "jsonwebtoken";

class AuthService {

    private readonly userModel = UserModel
    private readonly s3Service = new S3Service()
  private readonly _userRepo = new UserRepositor() ;
  constructor() {}
  signup = async (req: Request, res: Response, next: NextFunction) => {
    let { fname, lname, email, password, CPassword, age, gender, phone, role }: IUser = req.body;
    
  
    const emailExists = await this._userRepo.findOne({
      filter: { email },
      projection: {},
      options: {},
    });
    if (emailExists) {
      throw new AppError(`Email:${email} already exists`, 400);
    }
    const newUser = await this._userRepo.createUser({
      fname,
      lname,
      email,
      password,
      CPassword,
      age,
      gender,
      phone,
      role,
    });
    res
      .status(201)
      .json({ message: "User created successfully", user: newUser });
  };
    signIn = async (req: Request, res: Response, next: NextFunction) => {

        let { email, password } = req.body


        const emailExist = await this._userRepo.findOne({ email } as any)
        if (!emailExist) throw new AppError("email not exist", 400)


        const token = jwt.sign({ id: emailExist._id }, "ahmed@123")

        res.status(200).json({ message: "done", token })

    }
}

export default new AuthService();
