// Not found middleware
const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404); // Set the status code to 404 (Not Found)
  next(error); // next does not send the error to the client, it just passes it to the next middleware
};

// Error handler middleware what is called when next(error) is called in the notFound middleware or in any other middleware
const errorHandler = (err, req, res, next) => {
  console.log("Error Handler",res.headersSent);
  if (res.headersSent) {
    return next(err);
  }

  res
    .status(err.statusCode || 500) // 500 is the default status code for internal server error
    .json({ message: err.message || "Unknown Error" });
};

export { notFound, errorHandler };
