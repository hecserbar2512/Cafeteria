# API Documentation for Sit&Joy Café

## Overview
The Sit&Joy Café API provides endpoints for managing reservations. This documentation outlines the available endpoints, request formats, and response formats.

## Base URL
```
http://yourdomain.com/api
```

## Endpoints

### Create Reservation
- **Endpoint:** `/reservations/create`
- **Method:** `POST`
- **Description:** This endpoint allows users to create a new reservation.

#### Request Format
The request should be sent as a JSON object in the body with the following fields:
- `name` (string, required): The name of the person making the reservation.
- `date` (string, required): The date of the reservation in YYYY-MM-DD format.
- `time` (string, required): The time of the reservation in HH:MM format.
- `partySize` (integer, required): The number of people for the reservation.
- `contact` (string, required): Contact information for confirmation.

##### Example Request
```json
{
  "name": "John Doe",
  "date": "2023-10-15",
  "time": "18:30",
  "partySize": 4,
  "contact": "john.doe@example.com"
}
```

#### Response Format
On successful creation of a reservation, the API will respond with a JSON object containing:
- `success` (boolean): Indicates if the reservation was created successfully.
- `message` (string): A confirmation message.
- `reservationId` (string): The unique identifier for the reservation.

##### Example Response
```json
{
  "success": true,
  "message": "Reservation created successfully.",
  "reservationId": "abc123"
}
```

#### Error Responses
In case of an error, the API will respond with a JSON object containing:
- `success` (boolean): Indicates if the reservation creation failed.
- `message` (string): An error message detailing what went wrong.

##### Example Error Response
```json
{
  "success": false,
  "message": "Invalid date format."
}
```

## Usage Instructions
1. Ensure your server is running and accessible.
2. Use a tool like Postman or cURL to send requests to the API.
3. Follow the request and response formats outlined above for successful interactions.

## Conclusion
This API allows for seamless reservation management for the Sit&Joy Café. For further assistance, please refer to the main project documentation or contact support.