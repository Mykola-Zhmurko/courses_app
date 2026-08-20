const { Router } = require('express')
const auth = require('../middleware/auth')
const User = require('../models/user')
const router = Router()

router.get('/', auth ,async (req, res)=>{
    res.render('profile',{
        settings: {
            title: req.i18n.page_title_profile,
            description: req.i18n.page_description_profile,
            url: req.originalUrl,
        },
        isProfile: true,
        user: req.user.toObject()
    })
})

router.post('/', auth, async (req, res)=>{
    try{
        const user = await User.findById(req.user._id)

        const toChange = {
            name: req.body.name
        }

        if(req.file){
            toChange.avatarUrl = req.file.path
        }
        Object.assign(user, toChange)
        await user.save()
        res.redirect('/profile')
    }catch(e){  
        console.log(e)
    }
})

module.exports = router