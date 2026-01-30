import app from './app';
import { env } from './config/env';

const PORT = env.PORT;

import connectDB from './config/db';

connectDB();

app.listen(PORT, () => {
    console.log(`Server running in ${env.NODE_ENV} mode on port ${PORT}`);
});
