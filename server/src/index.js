import { createApp } from './app.js'

const port = Number(process.env.PORT ?? 3000)
createApp().listen(port, (err) => {
  if (err) throw err
  console.log(`Poeage website and API: http://localhost:${port}`)
})
