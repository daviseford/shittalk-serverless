'use strict';

const { DynamoDB } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocument } = require('@aws-sdk/lib-dynamodb');
const dynamoDb = DynamoDBDocument.from(new DynamoDB());

module.exports = (event, callback) => {
  const data = JSON.parse(event.body);
  const params = {
    TableName: 'shittalk',
    IndexName: "submissionGSI",
    KeyConditionExpression: "submission = :v_submission",
    ExpressionAttributeValues: {
      ":v_submission": data.submission
    },
    ScanIndexForward: true
  };

  return dynamoDb.query(params, (error, data) => {
    console.log(error, data)
    if (error) {
      return callback(error, { error, duplicate: false, data });
    }
    if (data.Count === 0) {
      return callback(error, { error, duplicate: false, data });
    } else {
      return callback(error, { error, duplicate: true, data });
    }
  });
};
