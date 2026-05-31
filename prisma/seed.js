const prisma = require('../src/lib/prisma')

async function main() {
  const rcb = await prisma.team.create({
    data: {
      name: 'Royal Challengers Bangalore',
      shortName: 'RCB',
    },
  })

  const csk = await prisma.team.create({
    data: {
      name: 'Chennai Super Kings',
      shortName: 'CSK',
    },
  })

  await prisma.match.create({
    data: {
      series: 'IPL 2026',
      venue: 'Chinnaswamy Stadium',
      matchType: 'T20',
      status: 'RCB need 25 runs in 12 balls',

      score: '182/4',
      overs: '18.0',

      teamAId: rcb.id,
      teamBId: csk.id,
    },
  })

//   console.log('Seeded successfully')
}

main()
  .catch((e) => {
    console.error(e)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })