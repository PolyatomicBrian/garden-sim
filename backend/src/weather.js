const AWS = require('aws-sdk');

const dynamodb = new AWS.DynamoDB.DocumentClient();
const WEATHER_CACHE_TABLE = process.env.WEATHER_CACHE_TABLE;

// In production, this would be stored in AWS Secrets Manager
const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY || 'demo-key';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token',
  'Access-Control-Allow-Methods': 'GET,OPTIONS'
};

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

    if (event.httpMethod !== 'GET') {
      return {
        statusCode: 405,
        headers: corsHeaders,
        body: JSON.stringify({ error: 'Method not allowed' })
      };
    }

    const zipCode = event.queryStringParameters?.zipCode;
    
    if (!zipCode) {
      return {
        statusCode: 400,
        headers: corsHeaders,
        body: JSON.stringify({ error: 'zipCode parameter is required' })
      };
    }

    // Check cache first
    const cachedWeather = await getCachedWeather(zipCode);
    if (cachedWeather) {
      return {
        statusCode: 200,
        headers: corsHeaders,
        body: JSON.stringify(cachedWeather)
      };
    }

    // Fetch fresh weather data
    const weatherData = await fetchWeatherData(zipCode);
    
    // Cache the results
    await cacheWeatherData(zipCode, weatherData);

    return {
      statusCode: 200,
      headers: corsHeaders,
      body: JSON.stringify(weatherData)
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

async function getCachedWeather(zipCode) {
  try {
    const params = {
      TableName: WEATHER_CACHE_TABLE,
      Key: { zipCode }
    };

    const result = await dynamodb.get(params).promise();
    
    if (result.Item && result.Item.ttl > Math.floor(Date.now() / 1000)) {
      console.log('Returning cached weather data');
      return result.Item.data;
    }
    
    return null;
  } catch (error) {
    console.error('Error getting cached weather:', error);
    return null;
  }
}

async function cacheWeatherData(zipCode, weatherData) {
  try {
    // Cache for 1 hour
    const ttl = Math.floor(Date.now() / 1000) + 3600;
    
    const params = {
      TableName: WEATHER_CACHE_TABLE,
      Item: {
        zipCode,
        data: weatherData,
        ttl,
        updatedAt: new Date().toISOString()
      }
    };

    await dynamodb.put(params).promise();
    console.log('Cached weather data');
  } catch (error) {
    console.error('Error caching weather data:', error);
    // Don't throw - caching is not critical
  }
}

async function fetchWeatherData(zipCode) {
  // For demo purposes, return mock data
  // In production, this would call the OpenWeatherMap API
  
  if (OPENWEATHER_API_KEY === 'demo-key') {
    console.log('Using mock weather data for demo');
    return generateMockWeatherData(zipCode);
  }

  // Real API implementation would go here
  // const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?zip=${zipCode}&appid=${OPENWEATHER_API_KEY}&units=imperial`);
  // const forecastResponse = await fetch(`https://api.openweathermap.org/data/2.5/forecast?zip=${zipCode}&appid=${OPENWEATHER_API_KEY}&units=imperial`);
  
  return generateMockWeatherData(zipCode);
}

function generateMockWeatherData(zipCode) {
  const baseTemp = 65 + (Math.random() * 20); // 65-85°F
  const humidity = 40 + (Math.random() * 40); // 40-80%
  
  const descriptions = ['Sunny', 'Partly cloudy', 'Cloudy', 'Light rain', 'Clear'];
  const icons = ['01d', '02d', '03d', '10d', '01d'];
  
  const currentDescription = descriptions[Math.floor(Math.random() * descriptions.length)];
  const currentIcon = icons[descriptions.indexOf(currentDescription)];
  
  // Generate 7-day forecast
  const forecast = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    
    const dailyVariation = (Math.random() - 0.5) * 10;
    const high = Math.round(baseTemp + dailyVariation + 5);
    const low = Math.round(baseTemp + dailyVariation - 5);
    
    const precipChance = Math.floor(Math.random() * 100);
    const precipitation = precipChance > 70 ? Math.random() * 0.5 : 0;
    
    return {
      date: date.toISOString(),
      high,
      low,
      description: descriptions[Math.floor(Math.random() * descriptions.length)],
      icon: icons[Math.floor(Math.random() * icons.length)],
      precipitationChance: precipChance,
      precipitation: Math.round(precipitation * 100) / 100
    };
  });

  return {
    current: {
      temperature: Math.round(baseTemp),
      humidity: Math.round(humidity),
      description: currentDescription,
      icon: currentIcon
    },
    forecast,
    rainfall: {
      today: Math.round(Math.random() * 0.3 * 100) / 100,
      yesterday: Math.round(Math.random() * 0.5 * 100) / 100,
      thisWeek: Math.round(Math.random() * 2 * 100) / 100
    },
    zipCode,
    lastUpdated: new Date().toISOString()
  };
}