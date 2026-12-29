const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const {
  GraphQLEnumType,
  GraphQLError,
  GraphQLID,
  GraphQLInputObjectType,
  GraphQLInt,
  GraphQLList,
  GraphQLNonNull,
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLString
} = require('graphql');

const app = express();
const PORT = Number(process.env.PORT) || 4000;

const trains = [
  { id: 'train-12951', trainNumber: '12951', name: 'Mumbai Rajdhani', source: 'Mumbai', destination: 'Delhi', availableSeats: 3 },
  { id: 'train-12002', trainNumber: '12002', name: 'Shatabdi Express', source: 'Delhi', destination: 'Bhopal', availableSeats: 2 },
  { id: 'train-12952', trainNumber: '12952', name: 'Rajdhani Express', source: 'Delhi', destination: 'Mumbai', availableSeats: 0 }
];
const passengers = [
  { id: 'passenger-1', name: 'Aarav Sharma', age: 21 },
  { id: 'passenger-2', name: 'Meera Patel', age: 24 }
];
const bookings = [];
let nextPnr = 1;

const SeatClass = new GraphQLEnumType({
  name: 'SeatClass',
  values: { SLEEPER: {}, AC_3: {}, AC_2: {} }
});
const BookingStatus = new GraphQLEnumType({
  name: 'BookingStatus',
  values: { BOOKED: {}, CANCELLED: {} }
});

const TrainType = new GraphQLObjectType({
  name: 'Train',
  fields: {
    id: { type: new GraphQLNonNull(GraphQLID) },
    trainNumber: { type: new GraphQLNonNull(GraphQLString) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    source: { type: new GraphQLNonNull(GraphQLString) },
    destination: { type: new GraphQLNonNull(GraphQLString) },
    availableSeats: { type: new GraphQLNonNull(GraphQLInt) }
  }
});

const PassengerType = new GraphQLObjectType({
  name: 'Passenger',
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLID) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    age: { type: new GraphQLNonNull(GraphQLInt) },
    bookings: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(BookingType))),
      resolve: (passenger) => bookings.filter((booking) => booking.passengerId === passenger.id)
    }
  })
});

const BookingType = new GraphQLObjectType({
  name: 'Booking',
  fields: {
    pnr: { type: new GraphQLNonNull(GraphQLString) },
    train: {
      type: new GraphQLNonNull(TrainType),
      resolve: (booking) => trains.find((train) => train.id === booking.trainId)
    },
    passenger: {
      type: new GraphQLNonNull(PassengerType),
      resolve: (booking) => passengers.find((passenger) => passenger.id === booking.passengerId)
    },
    seatClass: { type: new GraphQLNonNull(SeatClass) },
    status: { type: new GraphQLNonNull(BookingStatus) }
  }
});

const BookingInput = new GraphQLInputObjectType({
  name: 'BookingInput',
  fields: {
    trainId: { type: new GraphQLNonNull(GraphQLID) },
    passengerId: { type: new GraphQLNonNull(GraphQLID) },
    seatClass: { type: new GraphQLNonNull(SeatClass) }
  }
});

const schema = new GraphQLSchema({
  query: new GraphQLObjectType({
    name: 'Query',
    fields: {
      searchTrains: {
        type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(TrainType))),
        args: {
          source: { type: new GraphQLNonNull(GraphQLString) },
          destination: { type: new GraphQLNonNull(GraphQLString) }
        },
        resolve: (_root, { source, destination }) => trains.filter((train) =>
          train.availableSeats > 0 &&
          train.source.toLowerCase() === source.trim().toLowerCase() &&
          train.destination.toLowerCase() === destination.trim().toLowerCase()
        )
      },
      bookingByPNR: {
        type: BookingType,
        args: { pnr: { type: new GraphQLNonNull(GraphQLString) } },
        resolve: (_root, { pnr }) => bookings.find((booking) => booking.pnr === pnr)
      }
    }
  }),
  mutation: new GraphQLObjectType({
    name: 'Mutation',
    fields: {
      bookTicket: {
        type: new GraphQLNonNull(BookingType),
        args: { input: { type: new GraphQLNonNull(BookingInput) } },
        resolve: (_root, { input }) => {
          const train = trains.find((item) => item.id === String(input.trainId));
          if (!train) throw new GraphQLError('Train not found.', null, null, null, null, null, { code: 'TRAIN_NOT_FOUND' });
          const passenger = passengers.find((item) => item.id === String(input.passengerId));
          if (!passenger) throw new GraphQLError('Passenger not found.', null, null, null, null, null, { code: 'PASSENGER_NOT_FOUND' });
          if (train.availableSeats <= 0) {
            throw new GraphQLError('No seats are available on this train.', null, null, null, null, null, { code: 'NO_SEATS' });
          }

          train.availableSeats -= 1;
          const booking = {
            pnr: `PNR${String(nextPnr++).padStart(6, '0')}`,
            trainId: train.id,
            passengerId: passenger.id,
            seatClass: input.seatClass,
            status: 'BOOKED'
          };
          bookings.push(booking);
          return booking;
        }
      },
      cancelTicket: {
        type: new GraphQLNonNull(BookingType),
        args: { pnr: { type: new GraphQLNonNull(GraphQLString) } },
        resolve: (_root, { pnr }) => {
          const booking = bookings.find((item) => item.pnr === pnr);
          if (!booking) throw new GraphQLError('Booking not found.', null, null, null, null, null, { code: 'BOOKING_NOT_FOUND' });
          if (booking.status === 'CANCELLED') {
            throw new GraphQLError('This booking has already been cancelled.', null, null, null, null, null, { code: 'ALREADY_CANCELLED' });
          }
          booking.status = 'CANCELLED';
          const train = trains.find((item) => item.id === booking.trainId);
          train.availableSeats += 1;
          return booking;
        }
      }
    }
  })
});

app.use('/graphql', graphqlHTTP({ schema, graphiql: true }));

if (require.main === module) {
  app.listen(PORT, () => console.log(`Railway GraphQL API running at http://localhost:${PORT}/graphql`));
}

module.exports = { app, schema };
