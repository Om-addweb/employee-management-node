require('dotenv').config();

const express = require('express');
const cors = require('cors');
const employeeRoutes = require('./routes/employees');	

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        message: 'Employee Management API is running!'
    });
});

app.get('/health', (req, res) => {
    res.json({
        status: 'healthy'
    });
});

const PORT = process.env.PORT || 5000;

app.use('/api/employees', employeeRoutes);

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});

