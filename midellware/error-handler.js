import { CustomAPIError } from "../errors/custom-errors.js";

const errorHandlerMiddleWare = (err, req, res, next) => {
  if (err instanceof CustomAPIError) {
    return res.status(err.statusCode).json({ msg: err.message });
  }
  res.status(500).json({ msg: "something went wrong, please try again" });
};

export default errorHandlerMiddleWare; 