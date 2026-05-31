const prisma = require('../../lib/prisma')

async function getLiveMatches(request, reply) {
  try {
    const matches = await prisma.match.findMany({
      include: {
        teamA: true,
        teamB: true,
      },

      orderBy: {
        createdAt: 'desc',
      },
    })

    return reply.send(matches)
  } catch (error) {
    console.log(error)

    return reply.status(500).send({
      success: false,
      message: 'Failed to fetch matches',
    })
  }
}

module.exports = {
  getLiveMatches,
}