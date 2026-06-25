const Product = require("./db");

const categories = [
    "Electronics",
    "Books",
    "Fashion",
    "Sports",
    "Furniture",
    "Beauty",
    "Grocery",
    "Toys"
];

async function seedDB() {
    try {

        // Delete existing products
        await Product.deleteMany({});
        console.log("Old Products Deleted");

        let productCount = 1;

        // 200 batches × 1000 = 200000 products
        for (let batch = 1; batch <= 200; batch++) {

            let products = [];

            for (let i = 1; i <= 1000; i++) {

                products.push({
                    name: `Product ${productCount}`,
                    category: categories[Math.floor(Math.random() * categories.length)],
                    price: Math.floor(Math.random() * 90000) + 1000
                });

                productCount++;
            }

            await Product.insertMany(products);

            console.log(`Batch ${batch}/200 Inserted`);
        }

        console.log("✅ 200000 Products Inserted Successfully");
        process.exit();

    } catch (err) {
        console.log(err);
        process.exit(1);
    }
}

seedDB();