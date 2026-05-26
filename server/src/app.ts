import express from "express";
import cors from "cors";
import analysisRoutes from "./routes/analysis.routes";
import { errorHandler } from "./middleware/errorHandler";

const app = express();

app.use(cors({ origin: /^http:\/\/localhost:\d+$/ }));
app.use(express.json());

app.use("/api", analysisRoutes);

app.use(errorHandler);

export default app;
