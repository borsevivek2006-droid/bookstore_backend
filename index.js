import express from 'express';
import connectDB from './config/db.js';
import authRoute from './route/auth.route.js';
import bookRoutes from './route/book.route.js';
import orderRoutes from "./route/order.routes.js"
import aiRoutes from "./route/ai.routes.js"
const app = express();



app.use(express.json());
connectDB();

const PORT = 3000;

app.get("/",(req,res)=>{
    res.send("Bookstore API is running");
});

app.use("/api/auth",authRoute);
app.use("/api/books",bookRoutes);
app.use("/api/ai",aiRoutes);

app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`);
});

