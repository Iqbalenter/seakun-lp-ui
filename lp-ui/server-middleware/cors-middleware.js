const cors = require('cors');

const whitelist = ['https://seakun.id', 'https://bo.seakun.id', 'https://blog.seakun.id', 'https://api.xendit.co', 'https://staging.seakun.id', 'https://bo-staging.seakun.id', 'https://blog-staging.seakun.id', 'http://seakun.id', 'http://bo.seakun.id', 'http://blog.seakun.id', 'http://api.xendit.co', 'http://staging.seakun.id', 'http://bo-staging.seakun.id', 'http://blog-staging.seakun.id']; // Add your allowed origins here
const corsOptions = {
  origin: function (origin, callback) {
    if (!origin || whitelist.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true, // Allow cookies and credentials
};

module.exports = cors(corsOptions);