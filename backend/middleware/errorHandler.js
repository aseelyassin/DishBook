const errorHandler = (error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }
    if (error.type === "entity.parse.failed") {
        return res.status(400).json({ error: "Invalid JSON body." });
    }
    if (error.type === "entity.too.large") {
        return res.status(413).json({ error: "Request body is too large." });
    }

    console.error("Request failed:", error.code || error.name);
    res.status(500).json({ error: "Something went wrong. Please try again." });
};

export default errorHandler;
