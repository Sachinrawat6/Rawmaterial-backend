const Style = require("../modals/style.modal");
const ApiError = require("../utils/ApiError");
const ApiResponse = require("../utils/ApiResponse");


// create style 
// const createStyle = async (req, res, next) => {
//   try {
//     const {
//       styleNumber,
//       patternNumber,
//       styleImage,

//       fabric_1_no,
//       fabric_1_name,
//       fabric_1_image,
//       fabric_1_average_xxs_m,
//       fabric_1_average_l_5xl,

//       fabric_2_no,
//       fabric_2_name,
//       fabric_2_image,
//       fabric_2_average_xxs_m,
//       fabric_2_average_l_5xl,

//       fabric_3_no,
//       fabric_3_name,
//       fabric_3_image,
//       fabric_3_average_xxs_m,
//       fabric_3_average_l_5xl,

//       accessory_1_no,
//       accessory_2_no,
//       accessory_3_no,
//     } = req.body;
    
//     // validate required fields 
//     if(!styleNumber){
//         throw new ApiError(400,"styleNumber is required");
//     }

//     // create style 

//     const style = await Style.create({
//       styleNumber,
//       patternNumber,
//       styleImage,

//       fabric_1_no,
//       fabric_1_name,
//       fabric_1_image,
//       fabric_1_average_xxs_m,
//       fabric_1_average_l_5xl,

//       fabric_2_no,
//       fabric_2_name,
//       fabric_2_image,
//       fabric_2_average_xxs_m,
//       fabric_2_average_l_5xl,

//       fabric_3_no,
//       fabric_3_name,
//       fabric_3_image,
//       fabric_3_average_xxs_m,
//       fabric_3_average_l_5xl,

//       accessory_1_no,
//       accessory_2_no,
//       accessory_3_no
//     });

//     res.status(200).json(new ApiResponse(201,"Style created successfully",style));
//   } catch (error) {
//     next(error);
//   }
// };
const createStyle = async (req, res, next) => {
  try {
    const {
      styleNumber,
      patternNumber,
      styleImage,

      fabric_1_no,
      fabric_1_name,
      fabric_1_image,
      fabric_1_average_xxs_m,
      fabric_1_average_l_5xl,

      fabric_2_no,
      fabric_2_name,
      fabric_2_image,
      fabric_2_average_xxs_m,
      fabric_2_average_l_5xl,

      fabric_3_no,
      fabric_3_name,
      fabric_3_image,
      fabric_3_average_xxs_m,
      fabric_3_average_l_5xl,

      accessory_1_no,
      accessory_2_no,
      accessory_3_no,
    } = req.body;

    if (!styleNumber) {
      throw new ApiError(400, "styleNumber is required");
    }

    const updateData = {
      patternNumber,
      styleImage,

      fabric_1_no,
      fabric_1_name,
      fabric_1_image,
      fabric_1_average_xxs_m,
      fabric_1_average_l_5xl,

      fabric_2_no,
      fabric_2_name,
      fabric_2_image,
      fabric_2_average_xxs_m,
      fabric_2_average_l_5xl,

      fabric_3_no,
      fabric_3_name,
      fabric_3_image,
      fabric_3_average_xxs_m,
      fabric_3_average_l_5xl,

      accessory_1_no,
      accessory_2_no,
      accessory_3_no,
    };

    const style = await Style.findOneAndUpdate(
      { styleNumber },
      { $set: updateData },
      { new: true, upsert: true }
    );

    res
      .status(200)
      .json(new ApiResponse(200, "Style created/updated successfully", style));
  } catch (error) {
    next(error);
  }
};


// get styles 
const getStyle = async (req, res, next) => {
  try {
    const { styleNumber, patternNumber } = req.query;

    if (styleNumber || patternNumber) {
      const style = await Style.findOne({
        $or: [
          styleNumber ? { styleNumber: Number(styleNumber) } : {},
          patternNumber ? { patternNumber: Number(patternNumber) } : {}
        ]
      });

      if (!style) throw new ApiError(404, "Style not found");

      return res.status(200).json(new ApiResponse(200, "Style fetched successfully", style));
    } else {
      const styles = await Style.find();

      if (styles.length === 0) throw new ApiError(404, "Styles not found");

      return res.status(200).json(new ApiResponse(200, "All styles fetched successfully", styles));
    }
  } catch (error) {
    next(error);
  }
};



// update style

const updateStyle = async (req,res,next)=>{
   try {
     const styleID = req.params.id;
     const updatedData = req.body;

     const updatedStyle = await Style.findByIdAndUpdate(styleID,updatedData,{new:true,runValidators:true});
     if(!updateStyle) throw new ApiError(404,"Style not found");

     res.status(200).json(new ApiResponse(200,"Style updated successfully",updatedStyle));
     
   } catch (error) {
    next(error);
   }
}

// delete style

const deleteStyle = async(req,res,next)=>{
    try {
        const styleID = req.params.id;
        
        const deletedStyle = await Style.findByIdAndDelete(styleID,{new:true})

        if(!deletedStyle) throw new ApiError(404,"Style not found")
        
        res.status(200).json(new ApiResponse(200,`${deleteStyle.styleNumber} deleted successfully`,deletedStyle));
    } catch (error) {
        next(error)
    }
}

module.exports = {createStyle, getStyle, updateStyle, deleteStyle}