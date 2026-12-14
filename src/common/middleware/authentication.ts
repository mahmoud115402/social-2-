import { AppError } from "../utils/globalErrorHandling";
import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import userRepo from "../../DB/repositories/user.repositories";

export const authentication = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { authorization } = req.headers;
  const [prefix, token] = authorization?.split(" ") as string[];

  if (!token) {
    throw new AppError("token not exist");
  }
  switch (prefix) {
    case "Basic":
      const data = Buffer.from(token, "base64").toString();
      const [] = data.split(":");
      break;
    case "Bearer":
      const decoded = jwt.verify(token, "mahmoud123") as JwtPayload;
      if (!decoded) {
        throw new AppError("InValid payload ", 400);
      }
      const user = await userRepo.findOne({
        filter: {
          _id: decoded.id,
        },
        projection: {},
        options: {},
      });

      if (!user) {
        throw new AppError("User not found", 404);
      }
      req.user = user;
      req.decoded = decoded;

      next();
      break;
    default:
      break;
  }

  // if (Math.floor(user?.changeCredentialAt?.getTime() / 1000) > decoded.iat) {
  //     throw new AppError("token is expire" , 400)
  // }

  // if (await redis_service.ttl(`revokeToken::${user.email}::${decoded.jti}`) > 0) {
  //     throw new AppError("this token is expire")
  // }
};
