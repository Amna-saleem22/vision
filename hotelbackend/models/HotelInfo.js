// import mongoose from "mongoose";

// const hotelInfoSchema = new mongoose.Schema({
//   name: String,
//   description: String,
//   history: String,
//   location: String,
//   rating: Number,
//   contact: String,
//   amenities: [String]
// });

// export default mongoose.model("HotelInfo", hotelInfoSchema);




import mongoose from "mongoose";

const hotelInfoSchema = new mongoose.Schema(
  {
    name: String,
    description: String,
    history: String,

    location: String,

    rating: Number,

    contact: String,

    email: String,

    website: String,

    amenities: [String],

    checkInTime: String,

    checkOutTime: String,

    policies: [String],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "HotelInfo",
  hotelInfoSchema
);