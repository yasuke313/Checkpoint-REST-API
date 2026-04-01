const express = require('express');
const { connectDatabase } = require('./config/database');
const app = require('./app');

const PORT = process.env.PORT || 3000;

connectDatabase();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});