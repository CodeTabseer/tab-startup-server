import express, { Request, Response } from "express";
import cors from "cors";
import router from "./app/routes";
import fileUpload from "express-fileupload";
import globalErrorHandler from "./app/middleware/globalErrorHandler";
import notFound from "./app/middleware/notFoundRoute";
const app = express();

app.use(express.json());
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "https://www.tabstartup.com",
      "https://portal.tabstartup.com",
    ],
  })
);

app.use("/api/v1", router);

const test = async (req: Request, res: Response) => {
  res.send({ message: "Tab Startup server is running" });
};

app.get("/", test);

app.use(globalErrorHandler);

app.use(express.urlencoded({ extended: true }));

app.use(fileUpload());
// not found route
app.use(notFound);

export default app;
