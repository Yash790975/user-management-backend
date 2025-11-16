const mongoose = require('mongoose');

const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ MongoDB Connected Successfully')
    } catch (error) {
        console.error('❌ MongoDB Connection Error:', error.message);
        process.exit(1); 
    }
}

module.exports = connectDB;













// For React front-end, go for ES7+ React snippets.

// For Express + Node backend, use ExpressJS Snippets + Node.js Extension Pack.

// To work with MongoDB, use the MongoDB for VS Code plugin.

// Use Path Intellisense + Auto Import to make your imports smoother.

// Use Tabnine if you want smarter AI-powered autocomplete.