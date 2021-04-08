const express = require('express')
const app = express()
const router = express.Router()
const nodemailer = require('nodemailer')
const cors = require('cors')
const creds = require('./config')
const port = process.env.PORT || 3002

const transport = {
    host: 'smtp.gmail.com',
    port: 587,
    auth: {
        user: creds.USER,
        pass: creds.PASS
    }
}

const transporter = nodemailer.createTransport(transport)

transporter.verify((err, success)=>{
    if ( err ) {
        console.log(err)
    } else {
        console.log('Server is ready to take messages')
    }
})

router.post('/send', (req, res, next)=>{
    const name = req.body.name
    const subject = req.body.subject
    const email = req.body.email
    const message = req.body.message
    const content = `name: ${name} \n email: ${email} \n message: ${message} `

    const mail = {
        from: name + '<' + email + '>',
        to: 'info@academicprowess.com',
        replyTo: name + '<' + email + '>',
        subject: subject,
        text: content
    }

    transporter.sendMail(mail, (err, data)=>{
        if(err) {
            res.json({
                status: 'fail'
            })
        } else {
            res.json({
                status: 'success'
            })

            transporter.sendMail({
                from: "Academic Prowess <info@academicprowess.com>",
                to: name + '<' + email + '>',
                replyTo: "Academic Prowess <info@academicprowess.com>",
                subject: subject,
                text: `Thank you for contacting Academic Prowess!\n\nWe have received your message as below: \nName: ${name}\nEmail: ${email}\nMessage: ${message}\n\nWe will get back to you as soon as possible.\nKind Regards,\nAcademic Prowess Admin.`
            }, (error, info)=>{
                if(error) {
                    console.log(error)
                } else{
                    console.log('Message sent: ' + info.response)
                }
            })
        }
    })
})

app.use(cors())
app.use(express.json())
app.use('/', router)
app.listen( port, ()=>{
    console.log('Server is now running on port ' + port)
})
