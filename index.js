require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const app = express();
const http = require("http");
const socketIO = require("socket.io");
const server = http.createServer(app);

const corsOptions = {
  credentials: true,
  origin: function (origin, cb) {
    console.log({ origin });
    cb(null, true);
  },
};

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cookieParser());

const io = socketIO(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});
app.use(cors(corsOptions));
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    name: "loginAccess",
    cookie: {
      maxAge: 60 * 60 * 1000,
    },
  })
);

// 自訂middlewares
// test
// const gd01 = require("./routes/gd01");
// app.use("/gd01", gd01);

// item
const item = require("./routes/item");
app.use("/item", item);

// customer-supplier
const customerSupplier = require("./routes/customerSupplier");
app.use("/customer-supplier", customerSupplier);

const PORT = process.env.WEB_PORT || 4066;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
