import app from "./app.js";
import { PORT } from "./const/index.js";
app.listen(PORT, () => {
    console.log(`App is running on ${PORT}`);
});
