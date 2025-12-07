import Product from "../model/shcema.js";

const getAllProductsStatic = async (req, res) => {
  const product = await Product.find({});
  res.status(200).json({ success: true, count: product.length, data: product });
};

const getAllProducts = async (req, res) => {
  const { featured, company, name, sort, fields, numericFilters } = req.query;

  let queryObject = {};
  if (featured) queryObject.featured = featured === "true";
  if (company) queryObject.company = company;
  if (name) queryObject.name = { $regex: name.trim(), $options: "i" };

  let sortList = "";

  if (sort) sortList = sort.split(",").join(" ");
  else {
    sortList = "rating";
  }

  let fieldsList = "";
  if (fields) {
    fieldsList = fields.split(",").join(" ");
  }
  if (numericFilters) {
    const operatorMap = {
      ">": "$gt",
      ">=": "$gte",
      "=": "$eq",
      "<": "$lt",
      "<=": "$lte",
    };
  
    const regEx = /\b(<|>|>=|<=|=)\b/g;
  
    let filter = numericFilters.replace(
      regEx,
      (match) => `-${operatorMap[match]}-`
    );
  
    const options = ["price", "rating"];
  
    filter.split(",").forEach(item => {
      const [fields, operator, value] = item.split("-");
      if (options.includes(fields)) {
        queryObject[fields] = { [operator]: Number(value) };
      }
    });
  }
  
  console.log(queryObject);
  
  // Pagination
  const limit = Number(req.query.limit) || 10;
  const page = Number(req.query.page) || 1;
  const skip = (page - 1) * limit;

  const product = await Product.find(queryObject)
    .sort(sortList)
    .select(fieldsList)
    .skip(skip)
    .limit(limit);

  res.status(200).json({ success: true, count: product.length, data: product });
};

export { getAllProducts, getAllProductsStatic };
