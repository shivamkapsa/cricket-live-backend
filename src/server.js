// const app = require('./app')
// const env = require('./config/env')

// const http = require('http')

// const { Server } = require('socket.io')

// const server = http.createServer(app.server)

// const io = new Server(server, {
//   cors: {
//     origin: '*',
//   },
// })

// global.io = io

// io.on('connection', (socket) => {
//   console.log('User connected:', socket.id)

//   socket.on('disconnect', () => {
//     console.log('User disconnected')
//   })
// })

// async function startServer() {
//   try {
//     await app.ready()

//     server.listen(env.PORT, () => {
//       console.log(`Backend running on port ${env.PORT}`)
//     })
//   } catch (error) {
//     console.log(error)

//     process.exit(1)
//   }
// }

// startServer()

const app = require('./app')
const env = require('./config/env')
const { Server } = require('socket.io')

async function startServer() {
  try {
    await app.listen({
      port: env.PORT,
      host: '0.0.0.0',
    })

    const io = new Server(app.server, {
      cors: {
        origin: '*',
      },
    })

    global.io = io

    io.on('connection', (socket) => {
      console.log('User connected:', socket.id)

      socket.on('disconnect', () => {
        console.log('User disconnected')
      })
    })

    console.log(`Backend running on port ${env.PORT}`)
  } catch (error) {
    console.error(error)
    process.exit(1)
  }
}

startServer()