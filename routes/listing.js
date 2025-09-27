const express = require("express");
const router = express.Router({ mergeParams: true });// use to access parameter of parent route
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");// .. means parent class
const passport = require("passport");
const { isLoggedin, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer = require('multer');
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

// Index Route & Create Route (same path): 
router.route("/").get(wrapAsync(listingController.index))
    .post(isLoggedin, validateListing, upload.single('listing[image]'), wrapAsync(listingController.createListing));



//New Route
router.get("/new", isLoggedin, listingController.renderNewForm);

// combine route which start from /:id path 
router.route("/:id")
    .get(wrapAsync(listingController.showListing))
    .put(isLoggedin, isOwner, upload.single('listing[image]'), validateListing, wrapAsync(listingController.updateListing))
    .delete(isLoggedin, isOwner, wrapAsync(listingController.destroyListing));
 
//Edit Route
router.get("/:id/edit", isLoggedin, isOwner,wrapAsync(listingController.renderEditForm));

module.exports = router;

// use router.route --> which removes same path functionality




//Index Route
// router.get("/", wrapAsync(listingController.index));

//Create Route
// router.post("/",isLoggedin,validateListing,wrapAsync(listingController.createListing));

//Show Route
// router.get("/:id", wrapAsync(listingController.showListing));

//Update Route
// router.put("/:id",isLoggedin,isOwner,validateListing,wrapAsync(listingController.updateListing));

//Delete Route
// router.delete("/:id",isLoggedin,isOwner,wrapAsync(listingController.destroyListing));
