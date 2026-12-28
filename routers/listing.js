const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { listingSchema } = require("../Schema.js");
const Listing = require("../models/listing.js");





const validateListing = (req, res, next) => {
  console.log("BODY:", req.body);

  let { error } = listingSchema.validate(req.body);

  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    console.log("JOI ERROR:", errMsg);
    throw new ExpressError(400, errMsg);
  }

  next();
};


//index route
router.get("/", wrapAsync(async(req, res) => {
  const allListings = await Listing.find();
  res.render("./listing/index.ejs", { allListings });
}));

//new route
router.get("/new", (req, res) => {
  res.render("./listing/new.ejs");
});

//show route
router.get("/:id",wrapAsync( async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id).populate("reviews");
  if(!listing){
    req.flash("error","Listing you requested for does not exist!");
    res.redirect("/listings");
  }
  res.render("./listing/show.ejs", { listing });
}));

//create route
router.post(
  "/",
  validateListing,
  wrapAsync(async (req, res, ) => {
    const newListing = new Listing(req.body.Listing);
    await newListing.save();
    req.flash("success","New listing created!");
    res.redirect("/listings");
  }),
);

//edit route
router.get("/:id/edit",wrapAsync( async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  res.render("./listing/edit.ejs", { listing });
}));

//update route
router.put("/:id",wrapAsync( async (req, res) => {
  let { id } = req.params;
  await Listing.findByIdAndUpdate(id, { ...req.body.Listing });
  req.flash("success","Listing was updated!");
  res.redirect("/listings");
}));

//delete route
router.delete("/:id",wrapAsync( async (req, res) => {
  let { id } = req.params;
  let deleteListings = await Listing.findByIdAndDelete(id);
  console.log(deleteListings);
  req.flash("success","listing was deleted!");
  res.redirect("/listings");
}));

module.exports = router;


