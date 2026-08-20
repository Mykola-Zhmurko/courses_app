const { Router } = require("express");
const router = Router();

router.get("/", (req, res) => {
  res.render("index", {
    settings: {
      title: "Courses App",
      description: req.i18n.page_description_home,
      url: req.originalUrl,
    },
    isHome: true,
  });
});

module.exports = router;
