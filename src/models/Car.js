import mongoose from "mongoose";

const Schema = mongoose.Schema;

const CarsSchema = new Schema({
    name: String
});

const Car = mongoose.model('cars', CarsSchema);
export default Car;