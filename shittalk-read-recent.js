'use strict';

const { DynamoDB } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocument } = require('@aws-sdk/lib-dynamodb');
const dynamoDb = DynamoDBDocument.from(new DynamoDB());

module.exports = (event, callback) => {
  const params = {
    TableName: 'shittalk',
    IndexName: 'createdLSI',
    ConsistentRead: false,
    ScanIndexForward: false,
  };

  return dynamoDb.scan(params, (error, data) => {
    if (error) {
      return callback(error, { error, data: [] });
    }
    if (!data || !data.Items) {
      callback(error, { error, data: [] });
    }
    return callback(error, { error, 
      data: data.Items.sort((a, b) => b.createdAt - a.createdAt).slice(0, 20) 
    });
  });
};
