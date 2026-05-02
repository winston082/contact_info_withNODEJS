import express from 'express';
const app = express();
import {connectDB} from './config/database.js';
import ContactRoutes from './routes/contacts.routs.js';



//conection database
connectDB();

const PORT=process.env.PORT


//Middleware
app.set('view engine',"ejs");
app.use(express.urlencoded({extended:false}));
app.use (express.static('public'));

//Routes
app.use('/',ContactRoutes);

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})