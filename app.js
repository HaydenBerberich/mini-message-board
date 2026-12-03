import express from "express";
import indexRouter from "./routes/indexRouter.js";

const app = express();

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

app.use("/", indexRouter);

app.listen(3000, () => {
  console.log("listening on 3000");
});
