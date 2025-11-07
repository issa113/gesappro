const express = require('express');
const cors = require('cors');
const approvisionnementRoutes = require('./src/routes/approvisionnementRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/approvisionnements', approvisionnementRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Backend running on http://localhost:${PORT}`));
