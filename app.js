const express = require("express");
const Product = require("./db");

const app = express();
const path = require("path");

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

// Home Page
app.get("/", async (req, res) => {

    try {

        const category = req.query.category;
        const cursorDate = req.query.cursorDate;
        const cursorId = req.query.cursorId;

        let query = {};

        if (category) {
            query.category = category;
        }

        if (cursorDate && cursorId) {

            query.$or = [

                {
                    updatedAt: {
                        $lt: new Date(cursorDate)
                    }
                },

                {
                    updatedAt: new Date(cursorDate),
                    _id: {
                        $lt: cursorId
                    }
                }

            ];

        }

        const products = await Product.find(query)
            .sort({
                updatedAt: -1,
                _id: -1,
            })
            .limit(20)
            .lean();

        let nextCursorDate = null;
        let nextCursorId = null;

        if (products.length > 0) {

            const last = products[products.length - 1];

            nextCursorDate = last.updatedAt.toISOString();
            nextCursorId = last._id;

        }

        res.render("index", {
            products,
            selectedCategory: category || "",
            nextCursorDate,
            nextCursorId
        });

    } catch (err) {

        console.log(err);
        res.send("Something went wrong");

    }

});


// Update Page
app.get("/update/:id", async (req, res) => {

    const product = await Product.findById(req.params.id);

    res.render("update", { product });

});


// Update Product
app.post("/update/:id", async (req, res) => {

    try {

        const { name, category, price } = req.body;

        await Product.findByIdAndUpdate(
            req.params.id,
            {
                name,
                category,
                price
            }
        );

        res.redirect("/");

    } catch (err) {

        console.log(err);
        res.send("Error Updating Product");

    }

});


app.listen(3000, () => {
    console.log("Server Started");
});