import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { userRoute } from "./modules/users/user.route";
import { profileRoute } from "./modules/profiles/profile.routes";
import { authRoute } from "./modules/auth/auth.route";

import logger from "./middleware/logger";

const app: Application = express();

app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

app.use(logger);

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "this is root",
  });
});

app.use("/api/v1/users", userRoute);

app.use("/api/v1/profiles", profileRoute);

app.use("/api/v1/auth", authRoute);

export default app;
