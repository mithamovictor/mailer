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
        to: 'vickarungaru@gmail.com',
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
                from: "Karungaru Mithamo <vickarungaru@gmail.com>",
                to: name + '<' + email + '>',
                replyTo: "Karungaru Mithamo <vickarungaru@gmail.com>",
                subject: subject,
                text: `Dear ${name},\n\nThank you for contacting me.\n\nI have received your message as below:\nName: ${name}\nEmail: ${email}\nMessage: ${message}\n\nI will get back to you as soon as possible.\n\nKind Regards,\nKarungaru Mithamo`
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
