import { Router } from "express";
import { getMessages, addMessage, getMessage } from "../db/queries.js";

const indexRouter = Router();

const messages = [
  {
    id: crypto.randomUUID(),
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
  },
  {
    id: crypto.randomUUID(),
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
  },
];

indexRouter.get("/", async (req, res) => {
  const messages = await getMessages();
  res.render("index", { messages });
});

indexRouter.get("/new", (req, res) => {
  res.render("form");
});

indexRouter.post("/new", async (req, res) => {
  await addMessage(req.body.text, req.body.author);

  res.redirect("/");
});

indexRouter.get("/:messageId", async (req, res) => {
  const message = await getMessage(req.params.messageId);

  res.render("message", { message });
});

export default indexRouter;
