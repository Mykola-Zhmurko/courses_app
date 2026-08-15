const fs = require('fs');
const path = require('path');

module.exports = (req, res, next) => {
   
    const lang = req.cookies?.lang || "en";
    let filePath = path.join(__dirname, '../locales', `${lang}.json`);

    try {
        const translations = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        res.locals.i18n = translations;
        res.locals.currentLang = lang;
        req.i18n = translations;
        next();
    } catch (err) {
        next(err);
    }
};