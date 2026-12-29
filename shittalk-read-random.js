'use strict';

const { DynamoDB } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocument } = require('@aws-sdk/lib-dynamodb');
const dynamoDb = DynamoDBDocument.from(new DynamoDB());
const _ = require('lodash')

module.exports = (event, callback) => {
  const params = {
    TableName: 'shittalk',
    IndexName: 'netvoteLSI',
    ConsistentRead: false,
    ScanIndexForward: true,
  };

  return dynamoDb.scan(params, (error, data) => {
    if (error) {
      return callback(error, { error, data: [] });
    }
    if (!data || !data.Items) {
      callback(error, { error, data: [] });
    }
    return callback(error, {
      error,
      data: _.sampleSize(data.Items, 20)
    });
  });
};
