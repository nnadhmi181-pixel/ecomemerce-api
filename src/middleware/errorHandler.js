

export const errorHandler = (err, req, res, next) => {
    console.log(`ERROR: ${err.message}`);
    const statusCode = err.statusCode || 500
    return res.status(statusCode).json({error: err.message})
}

