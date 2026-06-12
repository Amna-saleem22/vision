// import Room from "../models/Room.js";
// import HotelInfo from "../models/HotelInfo.js";

// export const getHotelContext = async () => {
//   try {
//     const rooms = await Room.find();
//     const info = await HotelInfo.findOne();

//     return {
//       rooms,
//       info,
//     };
//   } catch (error) {
//     console.error("HotelService Error:", error);
//     return {
//       rooms: [],
//       info: null,
//     };
//   }
// // };

import Room from "../models/Room.js";
import HotelInfo from "../models/HotelInfo.js";

export const getHotelContext = async () => {
  try {
    const rooms = await Room.find();
    const info = await HotelInfo.findOne();

    return {
      rooms,
      info,
    };
  } catch (error) {
    console.error("HotelService Error:", error);
    return {
      rooms: [],
      info: null,
    };
  }
};