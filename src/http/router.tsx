import { Hono } from "hono";
import { HomePage } from "../views/Home.tsx";

export const router = new Hono();

router.get("/", (c) => c.html(<HomePage />));
