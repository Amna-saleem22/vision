

// import { detectIntent } from "../services/intentService.js";
// import { generateReply } from "../services/aiService.js";
// import { getHotelContext } from "../services/hotelService.js";

// import Room from "../models/Room.js";
// import Booking from "../models/Booking.js";
// import Payment from "../models/Payment.js";
// import HotelInfo from "../models/HotelInfo.js";

// export const chat = async (req, res) => {
//   try {
//     const { message } = req.body;

//     if (!message) {
//       return res.status(400).json({
//         success: false,
//         error: "Message is required",
//       });
//     }

//     const intent = detectIntent(message);

//     let reply;

//     // 🟢 ROOM QUERY
//     if (intent === "ROOM") {
//       const rooms = await Room.find();

//       reply = {
//         type: "ROOM",
//         data: rooms,
//         message: rooms.length
//           ? "Rooms fetched successfully 🛏️"
//           : "Sorry, koi room available nahi hai 😔",
//       };
//     }

//     // 🟡 BOOKING QUERY
//     else if (intent === "BOOKING") {
//       const bookings = await Booking.find();

//       reply = {
//         type: "BOOKING",
//         data: bookings,
//         message: bookings.length
//           ? "Booking data fetched 📑"
//           : "Koi booking records nahi mile 😔",
//       };
//     }

//     // 🔵 PAYMENT QUERY
//     else if (intent === "PAYMENT") {
//       const payments = await Payment.find();

//       reply = {
//         type: "PAYMENT",
//         data: payments,
//         message: payments.length
//           ? "Payment details fetched 💳"
//           : "Koi payment records nahi mile 😔",
//       };
//     }

//     // 🟣 HOTEL INFO QUERY
//     else if (intent === "HOTEL") {
//       const hotel = await HotelInfo.findOne();

//       reply = {
//         type: "HOTEL",
//         data: hotel,
//         message: hotel
//           ? "Hotel info fetched 🏨"
//           : "Hotel info available nahi hai 😔",
//       };
//     }

//     // 🤖 AI FALLBACK (ChatGPT/Hotel AI)
//     else {
//       const hotelData = await getHotelContext();

//       const aiMessage = await generateReply(message, hotelData);

//       reply = {
//         type: "AI",
//         message: aiMessage || "Sorry, AI service currently unavailable 🤖",
//       };
//     }

//     res.json({
//       success: true,
//       reply,
//     });
//   } catch (error) {
//     console.error("Chat Error:", error);

//     res.status(500).json({
//       success: false,
//       error: "Server error. Please try again later.",
//       reply: {
//         type: "AI",
//         message:
//           "Sorry, AI service is currently not responding. Please try again later 🤖",
//       },
//     });
//   }
// };

import { generateReply } from "../services/aiService.js";

import Room from "../models/Room.js";
import Booking from "../models/Booking.js";
import Payment from "../models/Payment.js";
import HotelInfo from "../models/HotelInfo.js";

export const chat = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message?.trim()) {
      return res.status(400).json({
        success: false,
        error: "Message is required",
      });
    }

    const [rooms, bookings, payments, hotel] = await Promise.all([
      Room.find().lean(),
      Booking.find().lean(),
      Payment.find().lean(),
      HotelInfo.findOne().lean(),
    ]);

    const aiMessage = await generateReply(message, {
      rooms,
      bookings,
      payments,
      hotel,
    });

    return res.json({
      success: true,
      reply: {
        type: "AI",
        message: aiMessage,
      },
    });
  } catch (error) {
    console.error("CHAT ERROR:", error);

    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};