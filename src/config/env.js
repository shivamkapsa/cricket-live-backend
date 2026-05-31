require('dotenv').config()

module.exports = {
  PORT: process.env.PORT,
  DATABASE_URL: process.env.DATABASE_URL,
  JWT_SECRET: process.env.JWT_SECRET,

  REDIS: {
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
  },

  CLIENT_URL: process.env.CLIENT_URL,
}