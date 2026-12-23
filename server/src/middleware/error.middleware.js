

export const errorHandler = (err, req, res, next) =>{
    const status = err.statuscode || 500;
    res.status(status).json({
        success: false,
        message: err.message
    })
}