const mongoose = require("mongoose");
const reviews = require("./reviews");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,
    image: {

        filename:{
            type: String,
            default: "listingimage"
        },

        url:{
            type: String,
        default: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRERoZHdMmWo4jgNRN6jO8JYfDNOBAOtUREzw99Hh1c3g&s=10",
        set: (v)=> v === " "?"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRERoZHdMmWo4jgNRN6jO8JYfDNOBAOtUREzw99Hh1c3g&s=10": v
        }
    },
    price: Number,
    location: String,
    country: String,
    reviews:[
        {
        type:Schema.Types.ObjectId,
        ref:"reviews"
    },
],
});

listingSchema.post("findByIdAndDelete",async(listing)=>{
    if(listing){
        await Review.deleteMany({_id:{$in:listing.reviews}});
    }
});
const Listing = mongoose.model("Listing",listingSchema);
module.exports = Listing;