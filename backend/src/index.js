import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";

const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.json({ message: "Hello world" });
});

connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server is runing on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.log("Error connecting to MongoDB", err.message);
  });
