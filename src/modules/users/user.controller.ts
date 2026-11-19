import type { Request, Response } from "express";
import { userService } from "./user.service";

const createUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.createUserIntoDB(req.body);

    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

const getAllUsers = async (req: Request, res: Response) => {
 
    try {
      const result = await userService.getAllUsersFromDB();

      res.status(200).json({
        success: true,
        message: "User fetched successfully",
        data: result.rows,
      });
      // console.log(result);
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: error?.message,
        error: error,
      });
    }
  };


export const userController = {
  createUser,
  getAllUsers,
};
