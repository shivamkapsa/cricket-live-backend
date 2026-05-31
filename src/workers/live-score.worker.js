const { Worker } = require('bullmq')
const redis = require('../lib/redis')

const worker = new Worker(
  'live-score-queue',

  async (job) => {
    console.log('Processing live score:', job.data)
  },

  {
    connection: redis,
  }
)

worker.on('completed', () => {
  console.log('Job completed')
})

worker.on('failed', (job, err) => {
  console.log('Job failed', err)
})