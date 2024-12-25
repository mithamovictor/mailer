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
    const content = `Hi Victor,\n\nPlease recieve the following message via your portfolio contact form:\n\nName: ${name} \nEmail: ${email} \nMessage: ${message}\n\nRegards,\n${name}`

    const mail = {
        from: name + '<' + email + '>',
        to: 'hello@mithamo.cc',
        replyTo: name + '<' + email + '>',
        subject: subject,
        text: content
    }

    transporter.sendMail(mail, (error, info)=>{
        if(error) {
            console.error(error);
            res.json({
                status: 'fail'
            })
        } else {
            console.log('Message sent: ' + JSON.stringify(info))
            res.json({
                status: 'success'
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
