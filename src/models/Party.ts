import { Document, model, Schema } from "mongoose";

export interface IParty extends Document {
  partyName: string;
  panNumber: string;
  phoneNumber: string;
  address: string;
}

const partySchema = new Schema<IParty>(
  {
    partyName: {
      type: String,
      required: true,
    },
    panNumber: {
      type: String,
      required: true,
      unique: true,
    },
    phoneNumber: {
      type: String,
      required: true,
      // unique: true,
    },
    address: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

// At the bottom of your Party model file
const Party = model<IParty>("Party", partySchema);

// This will log an error if the unique index fails to build (e.g. because duplicates exist)
Party.on("index", (error) => {
  if (error) {
    console.error("❌ MongoDB Index Error:", error.message);
  } else {
    console.log("✅ MongoDB Unique Indexes Synced");
  }
});

export default Party;

// export default model<IParty>("Party", partySchema);
