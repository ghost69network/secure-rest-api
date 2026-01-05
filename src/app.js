const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');

const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');

const {
    securityHeaders,
    preventClickjacking,
    preventMIMESniffing,
    xssProtection,
    contentSecurityPolicy
} = require('./middleware/securityMiddleware');

const { xssFilterOutput, validateContentType } = require('./middleware/xssFilter');

const app = express();

app.use(cors());
app.use(morgan('dev'));
app.use(helmet({ contentSecurityPolicy: false }));

app.use(securityHeaders);
app.use(preventClickjacking);
app.use(preventMIMESniffing);
app.use(xssProtection);
app.use(contentSecurityPolicy);

app.use(express.json({ limit: '100kb' }));
app.use(xssFilterOutput);
app.use(validateContentType);

app.get('/', (req, res) => {
    res.json({ message: 'Secure REST API', status: 'OK' });
});

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);

app.use((req, res) => {
    res.status(404).json({ success: false, message: 'Not found' });
});

app.use((err, req, res, next) => {
    res.status(500).json({
        success: false,
        message: process.env.NODE_ENV === 'development' ? err.message : 'Server error'
    });
});

const PORT = process.env.PORT || 5050;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
