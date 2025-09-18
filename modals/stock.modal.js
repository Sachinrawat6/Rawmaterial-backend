const mongoose  = require("mongoose");

const stockSchema = new mongoose.Schema({
    fabricNumber:{
        type:Number,
        required:true
    },
    fabricName:{
        type:String,
        required:true,
    },
    fabricImage:{
        type:String,
    },
    fabricType:{
        type:String,
        required:true,
    },
    fabricPrimaryColor:{
        type:String
    },
    fabricSecondaryColor:{
        type:String,
    },
    otherFabricPrimaryColor:{
        type:String
    },
    otherFabricSecondaryColor:{
        type:String
    },
    otherFabricType:{
        type:String
    },
    print:{
        type:String
    },
    shads:{
        type:String
    },
    ratePerMeter:{
        type:String
    },
    style_1:{
        type:Number
    },
    style_2:{
        type:Number
    },
    style_3:{
        type:Number
    },
    style_4:{
        type:Number
    },
    style_5:{
        type:Number
    },
    quantity:{
        type:Number
    },
    location:{
        type:String
    }

})

const Stock = mongoose.model('Stock',stockSchema);
module.exports = Stock;