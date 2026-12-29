export default (err, req, res, next) => {
    console.error(err.stack);

    if (res.headersSent) return next(err);

    if (err.name === 'MulterError' || err.message === 'Invalid file type') {
        return res.status(400).json({ success: false, error: 'File upload error', details: err.message });
    }

    // Body parser errors (bad JSON, payload too large) carry their own 4xx status.
    const status = err.status >= 400 && err.status < 500 ? err.status : 500;
    res.status(status).json({
        success: false,
        error: status === 500 ? 'Something went wrong' : 'Invalid request',
        details: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
};
