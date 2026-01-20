const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// 1) Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/classcatch", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.error("❌ DB connection error:", err));

// 2) Define User schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String
});
const User = mongoose.model("User", userSchema);

// 3) Insert / Update Teacher1
async function createTeacher() {
  try {
    const hashedPassword = await bcrypt.hash("123456", 10);

    const teacher = await User.findOneAndUpdate(
      { email: "Teacher1@classcatch.com" },   // search by email
      {
        name: "Teacher One",
        email: "Teacher1@classcatch.com",
        password: hashedPassword,
        role: "teacher"
      },
      { upsert: true, new: true }   // create if not exists
    );

    console.log("✅ Teacher inserted/updated:", teacher);
    process.exit();
  } catch (err) {
    console.error("❌ Error:", err);
    process.exit(1);
  }
}

createTeacher();
