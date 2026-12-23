const mongoose = require("mongoose");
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


    reviews: [
    {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Review"
    }
    ]
});



const Listing = mongoose.model("Listing",listingSchema);
module.exports = Listing;


