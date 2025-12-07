import env from "dotenv";
import e from "express";
import morgan from "morgan";
import notFound from "./midellware/notFound.js";
import errorMiddleware from "./midellware/error-handler.js";
import connectDB from "./db/connect.js";
import productsRouter from "./routes/products.js";
env.config();

const app = e();
const port = process.env.PORT || 3000;

//middlware
app.use(e.json());
app.use(morgan("dev"));





//routes
app.get("/", (req, res) => {
  res.send('<h1>Store API </h1>   <a href="/api/v1/products">products</a>');
});

app.use("/api/v1/products",productsRouter)










app.use(notFound);
app.use(errorMiddleware);

const start = async () => {
  try {
    await connectDB(process.env.MONGO_API);
    app.listen(port, () => {
      
      console.log(`server is listining on port ${port}`);
    });
  } catch (err) {
    console.log(err);
  }
};

start();