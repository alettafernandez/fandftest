import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request) {
  try {
    const body = await request.json()
    const { name, email, phone, enquiryType, message, recaptchaToken } = body

    // 1. Validate Google reCAPTCHA v2 if key is configured
    const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY
    if (recaptchaSecret && recaptchaToken) {
      const verifyUrl = 'https://www.google.com/recaptcha/api/siteverify'
      const verifyResponse = await fetch(verifyUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `secret=${recaptchaSecret}&response=${recaptchaToken}`,
      })

      const verifyData = await verifyResponse.json()
      if (!verifyData.success) {
        return NextResponse.json(
          { error: 'reCAPTCHA verification failed. Please try again.' },
          { status: 400 }
        )
      }
    } else if (recaptchaSecret && !recaptchaToken) {
      return NextResponse.json(
        { error: 'reCAPTCHA token is missing.' },
        { status: 400 }
      )
    }

    // 2. Determine Recipients and Routing
    let recipients = []
    const messageContent = (message || '').trim().toLowerCase()

    // Test routing checks
    if (messageContent.includes('test-outlook')) {
      recipients = [process.env.TEST_OUTLOOK_EMAIL || '']
    } else if (messageContent.includes('test-gmail')) {
      recipients = [process.env.TEST_GMAIL_EMAIL || '']
    } else {
      // Normal production routing
      const contactRecipients = process.env.CONTACT_RECIPIENTS
      recipients = contactRecipients ? contactRecipients.split(',').map((r) => r.trim()) : []
    }

    recipients = recipients.filter(Boolean)
    if (recipients.length === 0) {
      return NextResponse.json(
        { error: 'No recipient email addresses configured.' },
        { status: 500 }
      )
    }

    // 3. Construct HTML email contents with nice and professional styling
    const subjectAdmin = `New Website Enquiry [${enquiryType || 'General'}] - ${name}`
    const subjectUser = `Thank you for contacting Flora & Fauna Eco Park`

    const htmlContentAdmin = `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; max-width: 600px; margin: 0 auto; padding: 30px; border: 1px solid #e2e8f0; border-radius: 16px; background-color: #ffffff; color: #1a202c;">
        <!-- Header -->
        <div style="text-align: center; padding-bottom: 25px; border-bottom: 2px solid #edf2f7; margin-bottom: 25px;">
          <h1 style="color: #127226; margin: 0; font-size: 24px; font-weight: 700; letter-spacing: -0.02em;">Flora & Fauna</h1>
          <p style="color: #718096; margin: 5px 0 0 0; font-size: 14px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em;">New Form Submission</p>
        </div>
        
        <!-- Subtitle -->
        <p style="font-size: 16px; color: #4a5568; margin-top: 0; margin-bottom: 20px;">You have received a new enquiry from the website contact form. Here are the details:</p>
        
        <!-- Info Table -->
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 25px;">
          <tr>
            <td style="padding: 12px 16px; font-weight: 600; color: #4a5568; border-bottom: 1px solid #edf2f7; width: 140px; background-color: #f7fafc;">Full Name</td>
            <td style="padding: 12px 16px; color: #1a202c; border-bottom: 1px solid #edf2f7; font-weight: 500;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 12px 16px; font-weight: 600; color: #4a5568; border-bottom: 1px solid #edf2f7; background-color: #f7fafc;">Email Address</td>
            <td style="padding: 12px 16px; color: #1a202c; border-bottom: 1px solid #edf2f7; font-weight: 500;"><a href="mailto:${email}" style="color: #127226; text-decoration: none; border-bottom: 1px dashed #127226;">${email}</a></td>
          </tr>
          <tr>
            <td style="padding: 12px 16px; font-weight: 600; color: #4a5568; border-bottom: 1px solid #edf2f7; background-color: #f7fafc;">Mobile Number</td>
            <td style="padding: 12px 16px; color: #1a202c; border-bottom: 1px solid #edf2f7; font-weight: 500;">${phone || 'N/A'}</td>
          </tr>
          <tr>
            <td style="padding: 12px 16px; font-weight: 600; color: #4a5568; border-bottom: 1px solid #edf2f7; background-color: #f7fafc;">Enquiry Type</td>
            <td style="padding: 12px 16px; color: #1a202c; border-bottom: 1px solid #edf2f7; font-weight: 500;">${enquiryType || 'General Enquiry'}</td>
          </tr>
        </table>

        <!-- Message Box -->
        <div style="background-color: #f7fafc; padding: 20px; border-left: 4px solid #127226; border-radius: 4px 8px 8px 4px; margin-bottom: 30px;">
          <h4 style="margin: 0 0 10px 0; color: #2d3748; font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">Message:</h4>
          <p style="margin: 0; white-space: pre-wrap; font-size: 15px; color: #4a5568; line-height: 1.6;">${message}</p>
        </div>

        <!-- Footer -->
        <div style="border-top: 1px solid #edf2f7; padding-top: 20px; text-align: center;">
          <p style="font-size: 12px; color: #a0aec0; margin: 0;">This email was generated automatically by the Flora & Fauna server.</p>
        </div>
      </div>
    `

    const htmlContentUser = `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; max-width: 600px; margin: 0 auto; padding: 30px; border: 1px solid #e2e8f0; border-radius: 16px; background-color: #ffffff; color: #1a202c;">
        <!-- Header -->
        <div style="text-align: center; padding-bottom: 25px; border-bottom: 2px solid #edf2f7; margin-bottom: 25px;">
          <h1 style="color: #127226; margin: 0; font-size: 26px; font-weight: 700; letter-spacing: -0.02em;">Flora & Fauna</h1>
          <p style="color: #718096; margin: 5px 0 0 0; font-size: 14px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em;">Munnar Eco Park</p>
        </div>
        
        <!-- Welcome Greeting -->
        <h2 style="color: #2d3748; font-size: 20px; font-weight: 600; margin-top: 0; margin-bottom: 15px;">Hello ${name},</h2>
        <p style="font-size: 16px; color: #4a5568; margin-top: 0; margin-bottom: 20px; line-height: 1.7;">
          Thank you for reaching out to Flora & Fauna Munnar Eco Park! We have received your request regarding <strong>"${enquiryType || 'General Enquiry'}"</strong> and our team is already on it.
        </p>
        
        <p style="font-size: 16px; color: #4a5568; margin-top: 0; margin-bottom: 25px; line-height: 1.7;">
          We typically review all website enquiries within 24 to 48 hours and we will get back to you shortly at <a href="mailto:${email}" style="color: #127226; text-decoration: none; font-weight: 500;">${email}</a>.
        </p>

        <!-- Summary Card -->
        <div style="background-color: #f7fafc; padding: 20px; border-radius: 12px; margin-bottom: 30px; border: 1px solid #edf2f7;">
          <h3 style="margin: 0 0 12px 0; color: #2d3748; font-size: 15px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">Summary of your message:</h3>
          <p style="margin: 0; font-size: 14px; color: #718096; white-space: pre-wrap; font-style: italic; line-height: 1.6;">"${message}"</p>
        </div>

        <p style="font-size: 15px; color: #4a5568; margin-top: 0; margin-bottom: 25px; line-height: 1.7;">
          In the meantime, feel free to explore our website at <a href="https://florafauna.in" target="_blank" style="color: #127226; font-weight: 600; text-decoration: none; border-bottom: 1px solid #127226;">florafauna.in</a> to check out our eco-park experiences, tickets, and visitor guidelines.
        </p>

        <!-- Sign off -->
        <div style="margin-bottom: 30px;">
          <p style="margin: 0; font-size: 15px; color: #4a5568; font-weight: 500;">Best regards,</p>
          <p style="margin: 3px 0 0 0; font-size: 16px; color: #127226; font-weight: 700;">Flora & Fauna Team</p>
          <p style="margin: 2px 0 0 0; font-size: 13px; color: #718096;">Munnar Eco Park, Kerala</p>
        </div>

        <!-- Footer -->
        <div style="border-top: 1px solid #edf2f7; padding-top: 20px; text-align: center;">
          <p style="font-size: 12px; color: #a0aec0; margin: 0 0 5px 0;">This is an automated confirmation of your form submission.</p>
          <p style="font-size: 12px; color: #a0aec0; margin: 0;">&copy; 2026 Flora & Fauna Eco Park. All rights reserved.</p>
        </div>
      </div>
    `

    const serviceType = (process.env.EMAIL_SERVICE_TYPE || 'SMTP').toUpperCase()

    // 4. Send Email based on service type configuration
    if (serviceType === 'OAUTH2') {
      // ── Microsoft 365 Graph API OAuth2 Flow ──
      const tenantId = process.env.M365_TENANT_ID
      const clientId = process.env.M365_CLIENT_ID
      const clientSecret = process.env.M365_CLIENT_SECRET
      const senderContact = process.env.M365_SENDER_CONTACT

      if (!tenantId || !clientId || !clientSecret) {
        return NextResponse.json(
          { error: 'Microsoft 365 OAuth2 credentials are not configured.' },
          { status: 500 }
        )
      }

      if (!senderContact) {
        return NextResponse.json(
          { error: 'Microsoft 365 sender email address is not configured.' },
          { status: 500 }
        )
      }

      // Fetch Access Token from Microsoft identity endpoint
      const tokenResponse = await fetch(`https://login.microsoftonline.com/${tenantId}/oauth2/v2.0/token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          grant_type: 'client_credentials',
          client_id: clientId,
          client_secret: clientSecret,
          scope: 'https://graph.microsoft.com/.default',
        }),
      })

      const tokenData = await tokenResponse.json()
      if (!tokenResponse.ok || !tokenData.access_token) {
        console.error('M365 OAuth Token Error:', tokenData)
        return NextResponse.json(
          { error: 'Failed to authenticate with Microsoft 365 Graph API.' },
          { status: 500 }
        )
      }

      const accessToken = tokenData.access_token

      // Send Admin Email
      const adminGraphResponse = await fetch(`https://graph.microsoft.com/v1.0/users/${senderContact}/sendMail`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: {
            subject: subjectAdmin,
            body: {
              contentType: 'HTML',
              content: htmlContentAdmin,
            },
            toRecipients: recipients.map((emailAddr) => ({
              emailAddress: {
                address: emailAddr,
              },
            })),
            replyTo: [
              {
                emailAddress: {
                  address: email,
                },
              },
            ],
          },
          saveToSentItems: 'true',
        }),
      })

      if (!adminGraphResponse.ok) {
        const errorText = await adminGraphResponse.text()
        console.error('M365 Graph API Admin Send Error:', errorText)
        return NextResponse.json(
          { error: 'Microsoft Graph API failed to send the enquiry notification.' },
          { status: 502 }
        )
      }

      // Send User Confirmation Email
      try {
        await fetch(`https://graph.microsoft.com/v1.0/users/${senderContact}/sendMail`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: {
              subject: subjectUser,
              body: {
                contentType: 'HTML',
                content: htmlContentUser,
              },
              toRecipients: [
                {
                  emailAddress: {
                    address: email,
                  },
                },
              ],
              replyTo: [
                {
                  emailAddress: {
                    address: senderContact,
                  },
                },
              ],
            },
            saveToSentItems: 'true',
          }),
        })
      } catch (err) {
        console.error('M365 Graph API Confirmation Email Error (ignored to prevent blocking):', err)
      }

      return NextResponse.json({ success: true, message: 'Emails sent successfully via M365 Graph API!' })
    } else {
      // ── Standard SMTP Flow (Default fallback) ──
      const host = process.env.SMTP_HOST
      const port = parseInt(process.env.SMTP_PORT || '587', 10)
      const user = process.env.SMTP_USER
      const pass = process.env.SMTP_PASS
      const smtpSecure = (process.env.SMTP_SECURE || '').toUpperCase()

      if (!host || !user || !pass) {
        return NextResponse.json(
          { error: 'SMTP server credentials are not fully configured.' },
          { status: 500 }
        )
      }

      const secure = smtpSecure === 'SSL' || smtpSecure === 'TLS' || smtpSecure === 'TRUE' || port === 465;

      const transporter = nodemailer.createTransport({
        host,
        port,
        secure,
        auth: {
          user,
          pass,
        },
        tls: {
          rejectUnauthorized: false
        }
      })

      // Send Admin Email
      const adminMailOptions = {
        from: `"${name}" <${user}>`, // Standard servers override actual sender but user's name is set
        to: recipients.join(', '),
        replyTo: email,
        subject: subjectAdmin,
        html: htmlContentAdmin,
      }

      await transporter.sendMail(adminMailOptions)

      // Send User Confirmation Email
      try {
        const userMailOptions = {
          from: `"Flora & Fauna" <${user}>`,
          to: email,
          replyTo: user,
          subject: subjectUser,
          html: htmlContentUser,
        }
        await transporter.sendMail(userMailOptions)
      } catch (err) {
        console.error('SMTP Confirmation Email Error (ignored to prevent blocking):', err)
      }

      return NextResponse.json({ success: true, message: 'Emails sent successfully via SMTP!' })
    }
  } catch (error) {
    console.error('Send Email API Exception:', error)
    return NextResponse.json(
      { error: 'An internal error occurred while processing the email request.' },
      { status: 500 }
    )
  }
}
