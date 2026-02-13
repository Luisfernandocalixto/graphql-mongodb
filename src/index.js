import express from 'express';
import dotenv from 'dotenv';
// Mongodb Models
import Car from './models/Car.js';

import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

import typeDefs from './schema.js';
import resolvers from './resolvers.js';
import mongoose from 'mongoose';

dotenv.config();
const app = express();


mongoose.connect(process.env.DATABASE_URL)
    .then(() => console.log('mongodb connected'))
    .catch((err) => console.error(err));

// settings
app.set('port', process.env.PORT || 3000);

const SERVER = new ApolloServer({
    typeDefs,
    resolvers,
    introspection: true,
    playground: {
        endpoint: 'http://localhost:3000/graphql',
        settings: 'editor.theme: dark'
    },

});

// Routes
const { url } = await startStandaloneServer(SERVER, {
    context: async () => ({
        Car: Car
    }),
    listen: { port: 4000 }

}

);


// start the server
app.listen(app.get('port'), () => {
    console.log(`server on port http://localhost:3000 and ${url}`);
});