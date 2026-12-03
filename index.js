const express = require("express");
const cors = require("cors");
const path = require("path");
const app = express();
const data = require("./db/db");
const User = require("./models/users");
const authRoutes = require("./routes/auth");
const taskRoutes = require("./routes/task");
const userRouter = express.Router();

data.connect();

app.use(cors({ origin: "*" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/task", taskRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "The data is running properly",
  });
});

userRouter.get("/userDetails", async (req, res) => {
  try {
    const details = await User.find({}).select("name");
    console.log("Details", details);
    return res.status(200).json({
      success: true,
      data: details,
    });
  } catch (e) {
    return res.status(404).json({
      success: false,
      message: "Error",
    });
  }
});

userRouter.post("/createUser", async (req, res) => {
  try {
    const { email, name, age } = req.body;
    if (!email || !name || !age) {
      return res.status(400).json({
        success: false,
        message: "some data is missing",
      });
    }
    await User.insertOne({ email, name, age });
    return res.status(201).json({
      success: true,
      message: "User is created",
    });
  } catch (e) {
    console.log("Error:", e);
    return res.status(404).json({
      success: false,
      message: e,
    });
  }
});

userRouter.get("/getUser", async (req, res) => {
  try {
    const { id } = req.query;
    console.log("Id:", id);
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "we are not able to get the id",
      });
    }
    const getDetails = await User.findById(id).select("name");
    console.log("The get details:", getDetails);
    if (!getDetails) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    return res.status(200).json({
      success: true,
      data: getDetails.name,
    });
  } catch (e) {
    return res.status(404).json({
      success: false,
      message: e.message,
    });
  }
});

userRouter.get("/getUserOne/:id", async (req, res) => {
  try {
    const { id } = req.params;
    console.log("Name Dhoni:", id);
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "we are not able to get the id",
      });
    }
    const getDetails = await User.findById(id);
    if (!getDetails) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    return res.status(200).json({
      success: true,
      data: getDetails,
    });
  } catch (e) {
    return res.status(404).json({
      success: false,
      message: e.message,
    });
  }
});

userRouter.get("/getUserFullDetails/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const details = await User.findById(id);
    console.log("Details:", details);
    return res.status(200).json({
      success: true,
      data: details,
    });
  } catch (e) {
    console.log("Error:", e);
    return res.status(404).json({
      success: false,
      message: e.message,
    });
  }
});

userRouter.get("/userNames", async (req, res) => {
  try {
    const users = await User.find({}, { name: 1, _id: 0 });
    return res.status(200).json({
      success: true,
      data: users,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

app.use(userRouter);

app.listen(20000, () => {
  console.log("APP is running");
});
