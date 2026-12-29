# Assignment 4: Railway Ticket Booking GraphQL API

Express and GraphQL API for train search, nested ticket lookup, booking, and cancellation. Seed trains and passengers make the operations demonstrable immediately. Data is in memory and resets when the server restarts.

## Run

```powershell
npm install
npm start
```

Open `http://localhost:4000/graphql` to use GraphiQL. Set `PORT` to choose another port.

## Operations

```graphql
query {
  searchTrains(source: "Mumbai", destination: "Delhi") {
    trainNumber name availableSeats
  }
}
```

```graphql
mutation {
  bookTicket(input: {
    trainId: "train-12951"
    passengerId: "passenger-1"
    seatClass: AC_3
  }) {
    pnr status seatClass train { name availableSeats } passenger { name }
  }
}
```

Use `bookingByPNR(pnr: "...")` to fetch a booking and its nested train/passenger. `cancelTicket(pnr: "...")` changes its status and restores one seat. Seed passenger IDs are `passenger-1` and `passenger-2`; seed train IDs are `train-12951`, `train-12002`, and `train-12952`.
