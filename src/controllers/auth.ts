import { NextFunction, Request, Response } from "express";
import Users from "../models/Users.js";
import { hashSync, compareSync } from "bcrypt";
import jwt, { JwtPayload } from "jsonwebtoken";
import { LoginSchema, RegisterSchema } from "../schemas/users.js";
import { BadRequestException } from "../exceptions/badRequest.js";
import { ErrorCodes } from "../exceptions/root.js";
import { NotFoundException } from "../exceptions/notFound.js";
import { RefreshTokenSchema } from "../schemas/tokensSchema.js";

interface MyTokenPayload extends JwtPayload {
  _id: string;
}

export const signup = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { username, email, password } = RegisterSchema.parse(req.body);

  let user = await Users.findOne({ email });

  if (user) {
    throw new BadRequestException(
      "User Already Exists",
      ErrorCodes.USER_ALREADY_EXISTS
    );
  }

  const newUser = await new Users({
    email,
    password: hashSync(password, 10),
    username,
  }).save();

  res.status(201).json({
    user: {
      email: newUser.email,
      username: newUser.username,
    },
    message: "User Created Successfully",
  });
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.log("Inside login");
  const { email, password } = LoginSchema.parse(req.body);

  const user = await Users.findOne({ email });

  if (!user)
    throw new NotFoundException(
      "User Doesn't Exists",
      ErrorCodes.USER_NOT_FOUND
    );

  if (!compareSync(password, user.password)) {
    throw new BadRequestException(
      "Incorrect Email or Password",
      ErrorCodes.INCORRECT_PASSWORD
    );
  }

  const accessToken = generateAccessToken({ id: user._id });
  const refreshToken = generateRefreshToken({ id: user._id });

  res.status(200).json({
    user: {
      username: user.username,
    },
    accessToken: accessToken,
    refreshToken: refreshToken,
  });
};

// Refresh Token Route
export const refresh = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.log("Obtained Body", req.body)
  const { refreshToken } = RefreshTokenSchema.parse(req.body);

  if (!refreshToken) {
    throw new BadRequestException(
      "Refresh Token Doesn't exists",
      ErrorCodes.REFRESH_TOKEN_DOESNOT_EXIST
    );
  }

  const decoded = jwt.verify(
    refreshToken,
    process.env.JWT_REFRESH_SECRET
  ) as MyTokenPayload;

  const user = await Users.findById(decoded.id);

  if (!user) {
    throw new NotFoundException(
      "User no longer exists in our system",
      ErrorCodes.USER_NOT_FOUND
    );
  }

  // Generate new tokens
  const newAccessToken = generateAccessToken({ id: user._id });
  const newRefreshToken = generateRefreshToken({ id: user._id });

  // Return BOTH tokens (frontend expects both!)
res.json({
    user: {
      username: user.username,
    },
    accessToken: newAccessToken,
    refreshToken: newRefreshToken,
  });
};

const generateAccessToken = (user: object) => {
  const secret = process.env.JWT_SECRET;
  const expiration = process.env.JWT_EXPIRATION;

  if (!secret || !expiration) {
    throw new Error("JWT_SECRET or JWT_EXPIRATION is not defined in .env file");
  }

  return jwt.sign(user, secret, {
    expiresIn: expiration as any,
  });
};

const generateRefreshToken = (user: object) => {
  const secret = process.env.JWT_REFRESH_SECRET;
  const expiration = process.env.JWT_REFRESH_EXPIRATION;

  if (!secret || !expiration) {
    throw new Error("Error in making of the refresh token");
  }

  return jwt.sign(user, secret, {
    expiresIn: expiration as any,
  });
};
