const Redis = require('ioredis')
const env = require('../config/env')

const redis = new Redis({
  host: env.REDIS.host,
  port: env.REDIS.port,
})

module.exports = redis