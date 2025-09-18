const mongoose = require("mongoose");

const styleSchema = new mongoose.Schema({
  styleNumber: {
    type: Number,
    required: true,
    unique: true,
  },
  patternNumber: {
    type: Number,
    
  },
  styleImage: {
    type: String,
  },
  fabric_1_no: {
    type: Number,
    
    
  },
  fabric_1_name: {
    type: String,
  },
  fabric_1_image: {
    type: String,
  },
  fabric_1_average_xxs_m: {
    type: Number,
  },
  fabric_1_average_l_5xl: {
    type: Number,
  },

  fabric_2_no: {
    type: Number,
    
    
  },
  fabric_2_name: {
    type: String,
  },
  fabric_2_image: {
    type: String,
  },
  fabric_2_average_xxs_m: {
    type: Number,
  },
  fabric_2_average_l_5xl: {
    type: Number,
  },

  fabric_3_no: {
    type: Number,
    
    
  },
  fabric_3_name: {
    type: String,
  },
  fabric_3_image: {
    type: String,
  },
  fabric_3_average_xxs_m: {
    type: Number,
  },
  fabric_3_average_l_5xl: {
    type: Number,
  },

  accessory_1_no: {
    type: Number,
  },
  accessory_2_no: {
    type: Number,
  },
  accessory_3_no: {
    type: Number,
  },
});


const Style = mongoose.model("Style",styleSchema);
module.exports = Style;