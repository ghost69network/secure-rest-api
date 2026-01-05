const securityHeaders = (req, res, next) => {
    res.setHeader('X-DNS-Prefetch-Control', 'off');
    res.setHeader('X-Download-Options', 'noopen');
    res.setHeader('X-Permitted-Cross-Domain-Policies', 'none');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
    next();
};

const preventClickjacking = (req, res, next) => {
    res.setHeader('X-Frame-Options', 'DENY');
    next();
};

const preventMIMESniffing = (req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    next();
};

const xssProtection = (req, res, next) => {
    res.setHeader('X-XSS-Protection', '1; mode=block');
    next();
};

const contentSecurityPolicy = (req, res, next) => {
    res.setHeader(
        'Content-Security-Policy',
        "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; form-action 'self';"
    );
    next();
};

module.exports = {
    securityHeaders,
    preventClickjacking,
    preventMIMESniffing,
    xssProtection,
    contentSecurityPolicy
};
