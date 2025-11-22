const { v4: uuidv4 } = require('uuid')
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb')
const {
  DynamoDBDocumentClient,
  ScanCommand,
  PutCommand,
  UpdateCommand,
  DeleteCommand
} = require('@aws-sdk/lib-dynamodb')

const ddbClient = new DynamoDBClient({
  region: process.env.AWS_REGION || 'eu-central-1'
})

const docClient = DynamoDBDocumentClient.from(ddbClient)

const TABLE_NAME = 'mock-api-Todos'

function response(statusCode, body) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'OPTIONS,GET,POST,PUT,DELETE'
    },
    body: body != null ? JSON.stringify(body) : ''
  }
}

exports.handler = async (event) => {
  console.log('Event:', JSON.stringify(event))
  console.log('TABLE_NAME:', TABLE_NAME, 'REGION:', process.env.AWS_REGION)

  const method = event.httpMethod
  const path = event.resource
  const id = event.pathParameters && event.pathParameters.id

  if (method === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'OPTIONS,GET,POST,PUT,DELETE'
      },
      body: ''
    }
  }

  try {
    if (method === 'GET' && path === '/todos') {
      const data = await docClient.send(
        new ScanCommand({
          TableName: TABLE_NAME
        })
      )

      const items = (data.Items || []).sort((a, b) =>
        (a.createdAt || '').localeCompare(b.createdAt || '')
      )

      return response(200, items)
    }

    if (method === 'POST' && path === '/todos') {
      const body = JSON.parse(event.body || '{}')
      if (!body.title || typeof body.title !== 'string') {
        return response(400, { message: 'title is required' })
      }

      const item = {
        id: uuidv4(),
        title: body.title,
        completed: false,
        createdAt: new Date().toISOString()
      }

      await docClient.send(
        new PutCommand({
          TableName: TABLE_NAME,
          Item: item
        })
      )

      return response(201, item)
    }

    if (method === 'PUT' && path === '/todos/{id}') {
      if (!id) return response(400, { message: 'Missing id' })

      const body = JSON.parse(event.body || '{}')

      const updateExpressions = []
      const expressionAttributeNames = {}
      const expressionAttributeValues = {}

      if (typeof body.title === 'string') {
        updateExpressions.push('#title = :title')
        expressionAttributeNames['#title'] = 'title'
        expressionAttributeValues[':title'] = body.title
      }
      if (typeof body.completed === 'boolean') {
        updateExpressions.push('#completed = :completed')
        expressionAttributeNames['#completed'] = 'completed'
        expressionAttributeValues[':completed'] = body.completed
      }

      if (updateExpressions.length === 0) {
        return response(400, { message: 'No valid fields to update' })
      }

      const params = {
        TableName: TABLE_NAME,
        Key: { id },
        UpdateExpression: 'SET ' + updateExpressions.join(', '),
        ExpressionAttributeNames: expressionAttributeNames,
        ExpressionAttributeValues: expressionAttributeValues,
        ReturnValues: 'ALL_NEW'
      }

      const data = await docClient.send(new UpdateCommand(params))
      return response(200, data.Attributes)
    }

    if (method === 'DELETE' && path === '/todos/{id}') {
      if (!id) return response(400, { message: 'Missing id' })

      await docClient.send(
        new DeleteCommand({
          TableName: TABLE_NAME,
          Key: { id }
        })
      )

      return {
        statusCode: 204,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Headers': 'Content-Type',
          'Access-Control-Allow-Methods': 'OPTIONS,GET,POST,PUT,DELETE'
        },
        body: ''
      }
    }

    return response(404, { message: 'Not found' })
  } catch (err) {
    console.error(err)
    return response(500, { message: 'Internal server error', error: err.message })
  }
}
