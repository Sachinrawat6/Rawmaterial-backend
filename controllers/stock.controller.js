const Stock = require("../modals/stock.modal");
const ApiError = require("../utils/ApiError");
const ApiResponse = require("../utils/ApiResponse");

// get stock
const getStock = async (req, res, next) => {
  try {
    const { fabricNumber } = req.query;

    let stock;

    if (fabricNumber) {
      stock = await Stock.findOne({ fabricNumber: Number(fabricNumber) });

      if (!stock) {
        throw new ApiError(404, "Stock not found");
      }

      res.status(200).json(new ApiResponse(200, "Stock fetched successfully", stock));
    } else {
      stock = await Stock.find(); // return all stocks
      res.status(200).json(new ApiResponse(200, "All stocks fetched successfully", stock));
    }

  } catch (error) {
    next(error);
  }
};
// create stock
const createStock = async (req, res, next) => {
  try {
    const {
      fabricNumber,
      fabricName,
      fabricImage,
      fabricType,
      fabricPrimaryColor,
      fabricSecondaryColor,
      otherFabricPrimaryColor,
      otherFabricSecondaryColor,
      otherFabricType,
      print,
      shads,
      ratePerMeter,
      style_1,
      style_2,
      style_3,
      style_4,
      style_5,
      quantity,
      location,
    } = req.body;

    // if fabric number already exists
    const isFabricNumberExists = await Stock.findOne({fabricNumber});
    if(isFabricNumberExists){
        throw new ApiError(409,`${isFabricNumberExists.fabricNumber} fabric number already exists.`);
    }

    // Validate required fields
    if (!fabricNumber || !fabricName || !fabricType) {
      throw new ApiError(
        400,
        "fabricNumber, fabricName, and fabricType are required"
      );
    }

    const stock = await Stock.create({
      fabricNumber,
      fabricName,
      fabricImage,
      fabricType,
      fabricPrimaryColor,
      fabricSecondaryColor,
      otherFabricPrimaryColor,
      otherFabricSecondaryColor,
      otherFabricType,
      print,
      shads,
      ratePerMeter,
      style_1,
      style_2,
      style_3,
      style_4,
      style_5,
      quantity,
      location,
    });

    res.status(201).json(new ApiResponse(201,"Stock created successfully!",stock));
  } catch (error) {
    next(error);
  }
};


// update stock 
const updateStock = async(req,res,next)=>{
    try {
        const stockId = req.params.id;
        const updatedData = req.body;

        const updatedStock = await Stock.findByIdAndUpdate(stockId,updatedData,{new:true,runValidators:true});
        
        if(!updatedData){
            throw new ApiError(404,"Stock not found");
        }

        res.status(200).json(new ApiResponse(200,"Stock updated successfully",updatedStock));
    } catch (error) {
        
    }
}

// delete stock
const deleteStock = async(req,res,next)=>{
    const stockId = req.params.id;
    const deletedStock = await Stock.findByIdAndDelete(stockId,{new:true});

    if(!deletedStock){
        throw new ApiError(404,`Stock not found for delete`);
    }

    res.status(200).json(new ApiResponse(200,`${deletedStock.fabricNumber} deleted successfully`,deletedStock.fabricNumber))

}
module.exports = { getStock, createStock ,updateStock, deleteStock};
