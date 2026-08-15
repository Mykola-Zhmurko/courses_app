const {Router} = require('express')
const langMiddleware = require('../middleware/lang')
const router = Router()

router.get('/', (req, res)=>{
    res.render('index',{
    title: 'Courses App',
    isHome: true
    })
})

module.exports = router 