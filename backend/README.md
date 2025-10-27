backend/
│
├── app.js                 # main entry point
├── .env                   # env vars (Mongo URL, JWT secret)
├── package.json
│
├── config/
│   └── config.js           # DB connection
│
├── models/                 # MongoDB collections (Mongoose)
│   ├── User.js
│   ├── Post.js
│   └── Comment.js
│
├── controllers/            # business logic (API handlers)
│   ├── authController.js
│   ├── postController.js
│   └── commentController.js
│
├── routes/                 # API route definitions
│   ├── authRoutes.js
│   ├── postRoutes.js
│   └── commentRoutes.js
│
├── middlewares/            # middlewares (JWT verify, role check, validation)
│   └── authMiddleware.js
│
└── utils/                  # optional helpers (slugify, error handler, etc.)
    └── generateSlug.js


    https://chatgpt.com/c/68ef0cdd-44b0-8325-b971-fe7d52122766
