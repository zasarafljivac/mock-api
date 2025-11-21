const express = require('express')
const cors = require('cors')
const swaggerUi = require('swagger-ui-express')
const YAML = require('yamljs')
const path = require('path')

const app = express()
const port = process.env.DOCS_PORT || 3001

app.use(cors())

const openapiPath = path.join(__dirname, '..', 'openapi.yaml')
const swaggerDocument = YAML.load(openapiPath)

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument))

app.get('/', (req, res) => {
  res.redirect('/docs')
})

app.listen(port, () => {
  console.log(`Swagger UI docs available at http://localhost:${port}/docs`)
})
