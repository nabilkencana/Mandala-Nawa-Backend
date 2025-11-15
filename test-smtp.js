const nodemailer = require('nodemailer');

async function testSMTP() {
    console.log('🔧 Testing SMTP Configuration...');

    const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
            user: 'mohammad_kencana_33rpl@student.smktelkom-mlg.sch.id',
            pass: 'niub ymsz huff gerr', // Ganti dengan app password
        },
    });

    try {
        // Test connection
        console.log('📡 Testing connection to smtp.gmail.com...');
        await transporter.verify();
        console.log('✅ SMTP Connection Successful!');

        // Send test email
        console.log('📤 Sending test email...');
        const info = await transporter.sendMail({
            from: '"Mandala Nawa" <mohammad_kencana_33rpl@student.smktelkom-mlg.sch.id>',
            to: 'nabilkencana20@gmail.com',
            subject: 'Test SMTP Configuration',
            text: 'SMTP configuration test successful!',
            html: '<h1>SMTP Test</h1><p>Configuration is working!</p>',
        });

        console.log('✅ Test email sent:', info.messageId);

    } catch (error) {
        console.error('❌ SMTP Error:', error.message);

        if (error.code === 'EAUTH') {
            console.log('🔐 Authentication failed - check app password');
        } else if (error.code === 'EDNS') {
            console.log('🌐 DNS error - check SMTP_HOST configuration');
        }
    }
}

testSMTP();