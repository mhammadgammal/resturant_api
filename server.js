const express = require('express')

const app = express()

app.get('/', (req, res) => {
    res.status(200).send('Welcome to the Restaurant API')
})

const PORT = 8000

app.listen(
    PORT,
    () => console.log(`Server is running on http://localhost:${PORT}`)
)