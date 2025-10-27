import dotenv from 'dotenv';
dotenv.config();

import express from "express";
import { WebSocketServer } from "ws";
import { createServer } from "http";
import prisma from "./db.js";
import cors from "cors";
import UserRouter from "./routes/userRoute.js";
import CommentRouter from "./routes/commentRoute.js";
import PostRouter from "./routes/postRoute.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Routes
app.use("/api/users", UserRouter);
app.use("/api/comments", CommentRouter);
app.use("/api/posts", PostRouter);

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

// app.use((err, req, res, next) => {
//   console.error("Global error handler:", err);
//   res.status(500).json({ error: err.message, stack: err.stack });
// });


// --- WebSocket setup ---
const server = createServer(app);
const wss = new WebSocketServer({ server });

let clients = [];

wss.on("connection", (ws) => {
  console.log(" New WebSocket connection");
  clients.push(ws);

  ws.on("close", () => {
    clients = clients.filter((client) => client !== ws);
  });
});

export const broadcast = (data) => {
  clients.forEach((client) => {
    if (client.readyState === 1) {
      client.send(JSON.stringify(data));
    }
  });
};

// --- Start server ---
const PORT = 5000;

const startServer = async () => {
  try {
    await prisma.$connect();
    console.log(" Database connected successfully");

    server.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
  } catch (err) {
    console.error(" Database connection failed:", err.message);
  }
};

startServer();



// import express from "express";
// import prisma from "./db.js";
// import cors from "cors"
// import UserRouter from "./routes/userRoute.js"
// import CommentRouter from "./routes/commentRoute.js"
// import PostRouter from "./routes/postRoute.js"

// const app = express();


// app.use(express.json());
// app.use(express.urlencoded({extended:true}))
// app.use(cors());

// // Register routes
// app.use("/api/users", UserRouter);
// app.use("/api/comments", CommentRouter)
// app.use("/api/posts", PostRouter)

// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(500).json({ error: "Something went wrong!" });
// });



// const PORT = 5000;

// const startServer = async () => {
//   try {
//     await prisma.$connect();
//     console.log("Database connected successfully"); 

//     app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
//   } catch (err) {
//     console.error(" Database connection failed:", err.message);
//   }
// };

// startServer();
