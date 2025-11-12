// import nodemailer from "nodemailer";
// import { NextResponse } from "next/server";

// export async function POST(req, res) {
//   try {
//     const requestData = await req.json();

//     // Create a transporter using SMTP details
//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: "services@hithlakshsolutions.com",
//         pass: "gvcjkqbrthcejhdg",
//       },
//       tls: {
//     rejectUnauthorized: false // ⚠️ Only for development!
//    }
//     });

//     // Create an email message
//     const mailOptions = {
//       from:  `${requestData.email}`,
//       to: 'services@hithlakshsolutions.com',
//       subject: requestData.subject,
//       text: `
//       User Name: ${requestData.name}       
//       User Contact number: ${requestData.number}
//       User Mail: ${requestData.email}
//       Subject: ${requestData.subject}
//       Message: ${requestData.message}`,
//     };

//     // Send the email
//     const info = await transporter.sendMail(mailOptions);

//     console.log("Email sent:", info.response);
//     return NextResponse.json({
//       success: true,
//       message: "Email sent successfully",
//     });
//   } catch (error) {
//     console.error("Error:", error);
//     return Response.json(
//       {
//         success: false,
//         message: "Internal server error, please try again",
//       },
//       {
//         status: 500,
//       }
//     );
//   }
// }

import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const requestData = await req.json();

    // Validate required fields
    if (!requestData.email || !requestData.name) {
      return NextResponse.json(
        {
          success: false,
          message: "Name and email are required",
        },
        { status: 400 }
      );
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: "services@hithlakshsolutions.com",
        pass: "brvpvrpxedyfxlmo",
      },
      tls: {
        rejectUnauthorized: false // ⚠️ Only for development!
      }
    });

    await transporter.verify();

    // Determine email content based on request type
    const isDemoRequest = requestData.requestType === "demo";
    
    // Email to customer
    const customerSubject = isDemoRequest 
      ? "Thank you for your demo request"
      : "Thank you for contacting us";
      
    const customerText = isDemoRequest
      ? `Dear ${requestData.name},
      
Thank you for requesting a demo with Hithlaksh Solutions. We're excited to show you what we can do!

We'll contact you shortly at ${requestData.email} to schedule your demo.

Here are the details you provided:
Name: ${requestData.name}
Company: ${requestData.company || "Not provided"}
Phone: ${requestData.number || "Not provided"}
Message: ${requestData.message || "No additional message"}

Looking forward to connecting with you!

Best regards,
Hithlaksh Solutions Team`
      : `Dear ${requestData.name},
      
Thank you for contacting Hithlaksh Solutions. We have received your message and will get back to you shortly.

Here's a copy of your submission:
Name: ${requestData.name}
Email: ${requestData.email}
Phone: ${requestData.number || "Not provided"}
Message: ${requestData.message || "No message"}

Best regards,
Hithlaksh Solutions Team`;

    await transporter.sendMail({
      from: '"Hithlaksh Services" <services@hithlakshsolutions.com>',
      to: requestData.email,
      subject: customerSubject,
      text: customerText,
      html: `
        <h2>${customerSubject}</h2>
        <p>Dear ${requestData.name},</p>
        <p>${
          isDemoRequest 
            ? "Thank you for requesting a demo with Hithlaksh Solutions. We're excited to show you what we can do!<br/><br/>We'll contact you shortly to schedule your demo."
            : "Thank you for contacting Hithlaksh Solutions. We have received your message and will get back to you shortly."
        }</p>
        
        <h3>Your details:</h3>
        <p><strong>Name:</strong> ${requestData.name}</p>
        ${requestData.company ? `<p><strong>Company:</strong> ${requestData.company}</p>` : ''}
        <p><strong>Email:</strong> ${requestData.email}</p>
        ${requestData.number ? `<p><strong>Phone:</strong> ${requestData.number}</p>` : ''}
        ${requestData.message ? `<p><strong>Message:</strong> ${requestData.message}</p>` : ''}
        
        <p>Best regards,<br/>Hithlaksh Solutions Team</p>
      `,
    });

    // Email to internal team
    const internalSubject = isDemoRequest
      ? `New Demo Request: ${requestData.company || requestData.name}`
      : `New Contact Form Submission: ${requestData.name}`;

    await transporter.sendMail({
      from: '"Hithlaksh Services" <services@hithlakshsolutions.com>',
      to: "services@hithlakshsolutions.com",
      subject: internalSubject,
      text: `
        ${isDemoRequest ? "DEMO REQUEST DETAILS" : "CONTACT FORM SUBMISSION"}
        Name: ${requestData.name}
        Email: ${requestData.email}
        ${requestData.company ? `Company: ${requestData.company}` : ''}
        ${requestData.number ? `Phone: ${requestData.number}` : ''}
        ${requestData.message ? `Message: ${requestData.message}` : ''}
      `,
      html: `
        <h2>${isDemoRequest ? "Demo Request" : "Contact Form Submission"}</h2>
        <p><strong>Name:</strong> ${requestData.name}</p>
        <p><strong>Email:</strong> ${requestData.email}</p>
        ${requestData.company ? `<p><strong>Company:</strong> ${requestData.company}</p>` : ''}
        ${requestData.number ? `<p><strong>Phone:</strong> ${requestData.number}</p>` : ''}
        ${requestData.message ? `<p><strong>Message:</strong> ${requestData.message}</p>` : ''}
        <p><strong>Type:</strong> ${isDemoRequest ? "Demo Request" : "General Inquiry"}</p>
      `,
    });

    return NextResponse.json({
      success: true,
      message: "Email sent successfully",
    });

  } catch (error) {
    console.error("Full error details:", error);
    return NextResponse.json(
      {
        success: false,
        message: `Failed to send email. ${error.response || error.message}`,
      },
      { status: 500 }
    );
  }
}