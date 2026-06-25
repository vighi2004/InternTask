require("dotenv").config();
const mongoose = require("mongoose");
console.log(process.env.MONGO_URI); // TEMPORARY
mongoose.connect(process.env.MONGO_URI)

const productSchema = new mongoose.Schema({

    name: String,

    category: String,

    price: Number

}, {
    timestamps: true
});


productSchema.index({
    updatedAt: -1,
    _id: -1
});

productSchema.index({
    category: 1,
    updatedAt: -1,
    _id: -1
});

const Product = mongoose.model("Product", productSchema);

module.exports = Product;