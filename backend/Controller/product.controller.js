const Product = require("../Model/product.model");
const { createModel, viewMorePopulateModel } = require("../utils/commonModel");

exports.store = async (req, res) => {
  try {
    const { category_id, subcategory_id, p_name, p_price, status } = req.body;
    const result = await createModel(
      Product,
      { category_id, subcategory_id, p_name, p_price, status, p_image: req?.file?.filename },
      "Product Added"
    );
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Error creating product"
    });
  }
};

exports.index = async (req, res) => {
  try {
    const result = await viewMorePopulateModel(Product, "category_id", "name", "subcategory_id", "sub_name");
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Error fetching products"
    });
  }
}