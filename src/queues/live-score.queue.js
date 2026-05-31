const { Queue } = require('bullmq')
const redis = require('../lib/redis')

const liveScoreQueue = new Queue('live-score-queue', {
  connection: redis,
})

module.exports = liveScoreQueue