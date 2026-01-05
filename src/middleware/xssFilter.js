const xss = require('xss');

const sanitizeValue = (val) => {
    if (typeof val === 'string') return xss(val);
    if (Array.isArray(val)) return val.map(sanitizeValue);
    if (val && typeof val === 'object') {
        const out = {};
        for (const k of Object.keys(val)) out[k] = sanitizeValue(val[k]);
        return out;
    }
    return val;
};

const sanitizeInput = (req, res, next) => {
    if (req.body) req.body = sanitizeValue(req.body);
    if (req.query) req.query = sanitizeValue(req.query);
    if (req.params) req.params = sanitizeValue(req.params);
    next();
};

const preventNoSQLInjection = (req, res, next) => {
    const badKeys = ['__proto__', 'prototype', 'constructor', '$', '.'];
    const hasBad = (obj) => {
        if (!obj || typeof obj !== 'object') return false;
        for (const key of Object.keys(obj)) {
            if (badKeys.some((b) => key.includes(b))) return true;
            if (hasBad(obj[key])) return true;
        }
        return false;
    };

    if (hasBad(req.body) || hasBad(req.query) || hasBad(req.params)) {
        return res.status(400).json({ success: false, message: 'Invalid input' });
    }

    next();
};

const xssFilterOutput = (req, res, next) => {
    const originalJson = res.json.bind(res);
    res.json = (data) => originalJson(sanitizeValue(data));
    next();
};

const validateContentType = (req, res, next) => {
    const allowed = ['application/json', 'application/x-www-form-urlencoded'];
    if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
        const contentType = req.headers['content-type'] || '';
        const ok = allowed.some((t) => contentType.includes(t));
        if (!ok) {
            return res.status(415).json({ success: false, message: 'Unsupported content type' });
        }
    }
    next();
};

module.exports = {
    sanitizeInput,
    preventNoSQLInjection,
    xssFilterOutput,
    validateContentType
};
