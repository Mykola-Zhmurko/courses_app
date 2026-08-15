const { body } = require("express-validator");
const User = require("../models/user");

exports.registerValidators = [
  body("email")
    .isEmail()
    .withMessage((_, { req }) => req.i18n.val_error_email_invalid)
    .custom(async (value, { req }) => {
      try {
        const user = await User.findOne({ email: value });
        if (user) {
          return Promise.reject(
            req.i18n.val_error_email_used || "This email is already in use",
          );
        }
      } catch (e) {
        console.log(e);
      }
    })
    .normalizeEmail(),
  body("password", (_, { req }) => req.i18n.val_error_pass_length)
    .isLength({ min: 6, max: 56 })
    .isAlphanumeric()
    .trim(),
  body("confirm")
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error(req.i18n.val_error_pass_match);
      }
      return true;
    })
    .trim(),
];

exports.courseValidators = [
  body("title")
    .isLength({ min: 3 })
    .withMessage((_, { req }) => req.i18n.val_error_title_length)
    .trim(),
  body("price")
    .isNumeric()
    .isLength({ min: 1 })
    .withMessage((_, { req }) => req.i18n.val_error_price_valid),
  body("img", (_, { req }) => req.i18n.val_error_img_valid)
    .if((value) => value !== ".")
    .isURL(),
];
