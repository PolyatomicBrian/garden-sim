const AWS = require('aws-sdk');

const dynamodb = new AWS.DynamoDB.DocumentClient();
const PLANT_TYPES_TABLE = process.env.PLANT_TYPES_TABLE;

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token',
  'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS'
};

// Default plant types data
const defaultPlantTypes = [
  {
    id: 'tomato',
    name: 'Tomato',
    category: 'vegetable',
    growthStages: [
      {
        name: 'Seed',
        daysFromPlanting: 0,
        description: 'Recently planted seed',
        visualProperties: { size: 0.3, color: '#8B4513', icon: '🌱' }
      },
      {
        name: 'Sprout',
        daysFromPlanting: 7,
        description: 'First leaves emerging',
        visualProperties: { size: 0.5, color: '#90EE90', icon: '🌱' }
      },
      {
        name: 'Seedling',
        daysFromPlanting: 21,
        description: 'Young plant with true leaves',
        visualProperties: { size: 0.7, color: '#32CD32', icon: '🌿' }
      },
      {
        name: 'Mature',
        daysFromPlanting: 45,
        description: 'Full-grown plant with flowers',
        visualProperties: { size: 1.0, color: '#228B22', icon: '🍀' }
      },
      {
        name: 'Harvest Ready',
        daysFromPlanting: 75,
        description: 'Ripe tomatoes ready to pick',
        visualProperties: { size: 1.2, color: '#FF6347', icon: '🍅' }
      }
    ],
    wateringFrequency: 2,
    harvestWindow: 90,
    spacing: 18,
    companionPlants: ['basil', 'parsley'],
    description: 'Classic garden tomato, perfect for salads and cooking',
    careInstructions: [
      'Water deeply 2-3 times per week',
      'Provide support with stakes or cages',
      'Pinch suckers for better fruit production'
    ],
    icon: '🍅'
  },
  {
    id: 'lettuce',
    name: 'Lettuce',
    category: 'vegetable',
    growthStages: [
      {
        name: 'Seed',
        daysFromPlanting: 0,
        description: 'Recently planted seed',
        visualProperties: { size: 0.3, color: '#8B4513', icon: '🌱' }
      },
      {
        name: 'Sprout',
        daysFromPlanting: 5,
        description: 'First leaves emerging',
        visualProperties: { size: 0.4, color: '#90EE90', icon: '🌱' }
      },
      {
        name: 'Young Leaves',
        daysFromPlanting: 14,
        description: 'Small lettuce leaves forming',
        visualProperties: { size: 0.6, color: '#32CD32', icon: '🥬' }
      },
      {
        name: 'Harvest Ready',
        daysFromPlanting: 30,
        description: 'Full head ready for harvest',
        visualProperties: { size: 1.0, color: '#228B22', icon: '🥬' }
      }
    ],
    wateringFrequency: 1,
    harvestWindow: 45,
    spacing: 6,
    companionPlants: ['carrots', 'radishes'],
    description: 'Quick-growing leafy green, perfect for fresh salads',
    careInstructions: [
      'Keep soil consistently moist',
      'Harvest outer leaves first',
      'Plant in partial shade in hot weather'
    ],
    icon: '🥬'
  },
  {
    id: 'basil',
    name: 'Basil',
    category: 'herb',
    growthStages: [
      {
        name: 'Seed',
        daysFromPlanting: 0,
        description: 'Recently planted seed',
        visualProperties: { size: 0.3, color: '#8B4513', icon: '🌱' }
      },
      {
        name: 'Sprout',
        daysFromPlanting: 7,
        description: 'First leaves emerging',
        visualProperties: { size: 0.4, color: '#90EE90', icon: '🌱' }
      },
      {
        name: 'Young Plant',
        daysFromPlanting: 21,
        description: 'Fragrant leaves developing',
        visualProperties: { size: 0.7, color: '#32CD32', icon: '🌿' }
      },
      {
        name: 'Harvest Ready',
        daysFromPlanting: 40,
        description: 'Full, aromatic leaves ready to pick',
        visualProperties: { size: 1.0, color: '#228B22', icon: '🌿' }
      }
    ],
    wateringFrequency: 2,
    harvestWindow: 90,
    spacing: 8,
    companionPlants: ['tomato', 'peppers'],
    description: 'Aromatic herb perfect for cooking and pest control',
    careInstructions: [
      'Pinch flowers to encourage leaf growth',
      'Harvest regularly for best flavor',
      'Protect from cold temperatures'
    ],
    icon: '🌿'
  }
];

exports.handler = async (event) => {
  console.log('Event:', JSON.stringify(event, null, 2));

  try {
    if (event.httpMethod === 'OPTIONS') {
      return {
        statusCode: 200,
        headers: corsHeaders,
        body: ''
      };
    }

    if (event.httpMethod === 'GET') {
      return await getPlantTypes();
    }

    if (event.httpMethod === 'POST' && event.path.includes('/seed-data')) {
      return await seedPlantTypes();
    }

    return {
      statusCode: 405,
      headers: corsHeaders,
      body: JSON.stringify({ error: 'Method not allowed' })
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

async function getPlantTypes() {
  try {
    const params = {
      TableName: PLANT_TYPES_TABLE
    };

    const result = await dynamodb.scan(params).promise();

    // If no plant types in database, return default ones
    if (result.Items.length === 0) {
      console.log('No plant types found in database, returning defaults');
      return {
        statusCode: 200,
        headers: corsHeaders,
        body: JSON.stringify({
          plantTypes: defaultPlantTypes,
          count: defaultPlantTypes.length,
          source: 'default'
        })
      };
    }

    return {
      statusCode: 200,
      headers: corsHeaders,
      body: JSON.stringify({
        plantTypes: result.Items,
        count: result.Count,
        source: 'database'
      })
    };

  } catch (error) {
    console.error('Error getting plant types:', error);
    
    // Fallback to default data if database fails
    return {
      statusCode: 200,
      headers: corsHeaders,
      body: JSON.stringify({
        plantTypes: defaultPlantTypes,
        count: defaultPlantTypes.length,
        source: 'fallback'
      })
    };
  }
}

async function seedPlantTypes() {
  try {
    // Clear existing data first
    const scanParams = {
      TableName: PLANT_TYPES_TABLE
    };

    const existingItems = await dynamodb.scan(scanParams).promise();
    
    // Delete existing items
    for (const item of existingItems.Items) {
      await dynamodb.delete({
        TableName: PLANT_TYPES_TABLE,
        Key: { id: item.id }
      }).promise();
    }

    // Insert default plant types
    for (const plantType of defaultPlantTypes) {
      const params = {
        TableName: PLANT_TYPES_TABLE,
        Item: {
          ...plantType,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      };

      await dynamodb.put(params).promise();
    }

    return {
      statusCode: 200,
      headers: corsHeaders,
      body: JSON.stringify({
        message: 'Plant types seeded successfully',
        count: defaultPlantTypes.length
      })
    };

  } catch (error) {
    console.error('Error seeding plant types:', error);
    return {
      statusCode: 500,
      headers: corsHeaders,
      body: JSON.stringify({ error: 'Failed to seed plant types' })
    };
  }
}