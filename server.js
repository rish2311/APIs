// Starts the Sever 
import app from "./src/app";

const PORT = Process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})

