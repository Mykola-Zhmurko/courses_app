module.exports = function(req, res, next) {
    res.status(404).render('404', {
        title: req.i18n.page_title_404 || 'Page not found',
        description: req.i18n.page_description_404 || 'Page not found'
    })
}