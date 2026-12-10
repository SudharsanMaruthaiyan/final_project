const express = require("express");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();

app.get("/", (req, res) => {
  res.send("Api is create for final project");
});

// GET => /products  => fetch all the product data
app.get("/products", async (req, res) => {
  try {
    // 1, data from front-end
    // 2, db logic
    const productData = await prisma.products.findMany();

    // 3, data to front-end
    res.status(200).json({
      message: "Successfylly fetched the products data",
      data: productData,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error", error: error });
  }
});

// 10, ten , 5, asdfasd true
// GET: => /products/:product_id => fetch the product data by id
app.get("/products/:product_id", async (req, res) => {
  try {
    // 1, Data from front-end
    const { product_id } = req.params;

    // 2, Db logic
    const productDetailData = await prisma.products.findUnique({
      where: {
        product_id: product_id,
      },
    });

    // 3, Data to front-end
    res.status(200).json({
      message: "Successfylly fetched the data by product id",
      data: productDetailData,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error", error: error });
  }
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log("Server is running on", PORT);
});
