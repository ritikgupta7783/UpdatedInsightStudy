// Small in-memory limiter (per server instance), keyed by client IP.
export const rateLimit = ({ windowMs, max }) => {
    const hits = new Map();

    setInterval(() => {
        const now = Date.now();
        for (const [key, entry] of hits) if (entry.resetAt <= now) hits.delete(key);
    }, windowMs).unref();

    return (req, res, next) => {
        const now = Date.now();
        let entry = hits.get(req.ip);
        if (!entry || entry.resetAt <= now) {
            entry = { count: 0, resetAt: now + windowMs };
            hits.set(req.ip, entry);
        }
        if (++entry.count > max) {
            const message = "Too many requests. Please try again later.";
            return res.status(429).json({ success: false, message, error: message });
        }
        next();
    };
};
