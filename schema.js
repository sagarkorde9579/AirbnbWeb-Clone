const Joi = require('joi');

module.exports.listingSchema = Joi.object({
  listing: Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    price: Joi.number().required().min(0),
    location: Joi.string().required(),
    country: Joi.string().required(),
    image: Joi.object({
      url: Joi.string().uri(),
      filename: Joi.string()
    }).optional()  // image is optional
  }).required()
});


module.exports.reviewSchema = Joi.object({
  review: Joi.object({
    rating: Joi.number().required().min(1).max(5),
    comment: Joi.string().required()   // 👈 match form field
  }).required()
});


// module.exports.reviewSchema=Joi.object({
//   review:Joi.object({
//    rating:Joi.number().required().min(1).max(5),
//    comment:Joi.string().required(),
//   }).required(),
// });






















// const Joi = require('joi');

// module.exports.listingSchema = Joi.object({
//   listing: Joi.object({
//     title: Joi.string().required(),
//     description: Joi.string().required(),
//     price: Joi.number().required().min(0),
//     location: Joi.string().required(),
//     country: Joi.string().required(),
//     image: Joi.object({
//       url: Joi.string().uri(),
//       filename: Joi.string()
//     }).optional()  // <-- image is optional
//   }).required()
// });














// // module.exports.listingSchema = Joi.object({
// //   listing: Joi.object({
// //     title: Joi.string().required(),
// //     description: Joi.string().required(),       // fixed spelling
// //     price: Joi.number().required().min(0),
// //     location: Joi.string().required(),
// //     country: Joi.string().required(),
// //     image: Joi.string().allow("", null)         // fixed allow for empty/null
// //   }).required()
// // });
// module.exports.listingSchema = Joi.object({
//   listing: Joi.object({
//     title: Joi.string().required(),
//     description: Joi.string().required(),
//     price: Joi.number().required().min(0),
//     location: Joi.string().required(),
//     country: Joi.string().required(),
//     image: Joi.object({
//       url: Joi.string().uri().required(),       // URL is required
//       filename: Joi.string().optional()         // filename optional
//     }).required()
//   }).required()
// });

// module.exports.reviewSchema=Joi.object({
//   review:Joi.object({
//    rating:Joi.number().required().min(1).max(5),
//    comment:Joi.string().required(),
//   }).required(),
// });
