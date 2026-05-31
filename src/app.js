const Fastify = require('fastify')
const cors = require('@fastify/cors')

const matchRoutes = require('./modules/matches/matches.routes')

const app = Fastify({
  logger: true,
})

app.register(cors, {
  origin: '*',
})

app.get('/', async () => {
  return {
    success: true,
    message: 'Live Cricket Backend Running',
  }
})

app.register(matchRoutes, {
  prefix: '/api/matches',
})

module.exports = app