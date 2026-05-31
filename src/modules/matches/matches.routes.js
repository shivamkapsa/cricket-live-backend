const {
    getLiveMatches,
  } = require('./matches.controller')
  
  async function matchRoutes(fastify) {
    fastify.get('/live', getLiveMatches)
  }
  
  module.exports = matchRoutes