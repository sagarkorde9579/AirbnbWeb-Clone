const express = require("express");
// 👇 allow this router to use parent route params (like :id)
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const { validateReview, isLoggedin, isReviewAuthor } = require("../middleware.js");
const reviewController = require("../controllers/reviews.js");


// POST /listings/:id/reviews
router.post("/", isLoggedin, validateReview, wrapAsync(reviewController.createReview));

// DELETE /listings/:id/reviews/:reviewId
router.delete("/:reviewId", isLoggedin, isReviewAuthor, wrapAsync(reviewController.destroyReview));

module.exports = router;
