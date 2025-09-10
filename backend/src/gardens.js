const AWS = require('aws-sdk');
const { v4: uuidv4 } = require('uuid');

const dynamodb = new AWS.DynamoDB.DocumentClient();
const GARDENS_TABLE = process.env.GARDENS_TABLE;

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token',
  'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS'
};

exports.handler = async (event) => {
  console.log('Event:', JSON.stringify(event, null, 2));

  try {
    const method = event.httpMethod;
    const path = event.path;
    const body = event.body ? JSON.parse(event.body) : null;
    const queryParams = event.queryStringParameters || {};

    switch (method) {
      case 'GET':
        if (event.pathParameters && event.pathParameters.id) {
          return await getGarden(event.pathParameters.id);
        } else {
          return await listGardens(queryParams.userId);
        }
      
      case 'POST':
        return await createGarden(body);
      
      case 'PUT':
        if (event.pathParameters && event.pathParameters.id) {
          return await updateGarden(event.pathParameters.id, body);
        }
        break;
      
      case 'DELETE':
        if (event.pathParameters && event.pathParameters.id) {
          return await deleteGarden(event.pathParameters.id);
        }
        break;
      
      case 'OPTIONS':
        return {
          statusCode: 200,
          headers: corsHeaders,
          body: ''
        };
      
      default:
        return {
          statusCode: 405,
          headers: corsHeaders,
          body: JSON.stringify({ error: 'Method not allowed' })
        };
    }

    return {
      statusCode: 400,
      headers: corsHeaders,
      body: JSON.stringify({ error: 'Invalid request' })
    };

  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers: corsHeaders,
      body: JSON.stringify({ error: 'Internal server error' })
    };
  }
};

async function createGarden(gardenData) {
  const garden = {
    id: uuidv4(),
    ...gardenData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  const params = {
    TableName: GARDENS_TABLE,
    Item: garden
  };

  await dynamodb.put(params).promise();

  return {
    statusCode: 201,
    headers: corsHeaders,
    body: JSON.stringify(garden)
  };
}

async function getGarden(gardenId) {
  const params = {
    TableName: GARDENS_TABLE,
    Key: { id: gardenId }
  };

  const result = await dynamodb.get(params).promise();

  if (!result.Item) {
    return {
      statusCode: 404,
      headers: corsHeaders,
      body: JSON.stringify({ error: 'Garden not found' })
    };
  }

  return {
    statusCode: 200,
    headers: corsHeaders,
    body: JSON.stringify(result.Item)
  };
}

async function listGardens(userId) {
  let params;
  
  if (userId) {
    params = {
      TableName: GARDENS_TABLE,
      IndexName: 'UserIndex',
      KeyConditionExpression: 'userId = :userId',
      ExpressionAttributeValues: {
        ':userId': userId
      }
    };
  } else {
    params = {
      TableName: GARDENS_TABLE
    };
  }

  const result = userId 
    ? await dynamodb.query(params).promise()
    : await dynamodb.scan(params).promise();

  return {
    statusCode: 200,
    headers: corsHeaders,
    body: JSON.stringify({
      gardens: result.Items,
      count: result.Count
    })
  };
}

async function updateGarden(gardenId, updates) {
  const timestamp = new Date().toISOString();
  
  // Build update expression dynamically
  const updateExpressions = [];
  const expressionAttributeNames = {};
  const expressionAttributeValues = {};
  
  Object.keys(updates).forEach((key, index) => {
    if (key !== 'id' && key !== 'createdAt') {
      updateExpressions.push(`#${key} = :val${index}`);
      expressionAttributeNames[`#${key}`] = key;
      expressionAttributeValues[`:val${index}`] = updates[key];
    }
  });

  updateExpressions.push('#updatedAt = :timestamp');
  expressionAttributeNames['#updatedAt'] = 'updatedAt';
  expressionAttributeValues[':timestamp'] = timestamp;

  const params = {
    TableName: GARDENS_TABLE,
    Key: { id: gardenId },
    UpdateExpression: `SET ${updateExpressions.join(', ')}`,
    ExpressionAttributeNames: expressionAttributeNames,
    ExpressionAttributeValues: expressionAttributeValues,
    ReturnValues: 'ALL_NEW'
  };

  const result = await dynamodb.update(params).promise();

  return {
    statusCode: 200,
    headers: corsHeaders,
    body: JSON.stringify(result.Attributes)
  };
}

async function deleteGarden(gardenId) {
  const params = {
    TableName: GARDENS_TABLE,
    Key: { id: gardenId }
  };

  await dynamodb.delete(params).promise();

  return {
    statusCode: 204,
    headers: corsHeaders,
    body: ''
  };
}