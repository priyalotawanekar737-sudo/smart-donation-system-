const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema(
  {
    donor: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "User", 
      required: true 
    },

    title: { type: String, required: true },
    description: { type: String, required: true },
    city: { type: String, required: true },
    pincode: { type: String, required: true },

    status: {
      type: String,
      enum: ["pending", "accepted", "assigned", "on_the_way", "collected", "delivered"],
      default: "pending",
    },

    // NGO who accepted the donation
    acceptedBy: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "User" 
    },

    // Volunteer assigned by admin
    volunteerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    // Status for volunteer pickup tracking
    pickupStatus: {
      type: String,
      enum: ["none", "assigned", "on_the_way", "collected", "delivered"],
      default: "none",
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Donation", donationSchema);
