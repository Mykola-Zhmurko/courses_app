const { Router } = require("express");
const { validationResult } = require('express-validator')
const Course = require("../models/course");
const auth = require('../middleware/auth')
const { courseValidators } = require('../utils/validator')
const router = Router();

router.get("/", auth, (req, res) => {
  res.render("add", {
    settings: {
      title: req.i18n.page_title_add,
      description: req.i18n.page_description_add,
      url: req.originalUrl,
    },
    isAdd: true,
  });
});

router.post("/", auth, courseValidators, async (req, res) => {
  const errors = validationResult(req)

  if(!errors.isEmpty()){
    return res.status(422).render('add',{
      settings: {
        title: "Add course",
        description: req.i18n.page_description_add,
        url: req.originalUrl,
      },
      isAdd: true,
      error: errors.array()[0].msg,
      data:{
        title: req.body.title,
        price: req.body.price,  
        img: req.body.img,  
        userId: req.user
      }
    })
  }
  
  const course = new Course({
    title: req.body.title,
    price: req.body.price,
    img: req.body.img,  
    userId: req.user
  });
  try {
    await course.save();
    res.redirect("/courses");
  } catch (e) {
    console.log(e);
  }
});

module.exports = router;  
