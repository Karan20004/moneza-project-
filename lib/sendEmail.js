import nodemailer from "nodemailer";

export async function sendEmail(email, otp) {

  try {

    const transporter =
      nodemailer.createTransport({

        service: "gmail",

        auth: {

          user:
            process.env.EMAIL_USER,

          pass:
            process.env.EMAIL_PASS,

        },

      });

    await transporter.sendMail({

      from:
        process.env.EMAIL_USER,

      to: email,

      subject:
        "Moneza OTP Verification",

      html: `

        <div style="font-family:sans-serif;padding:20px">

          <h2>Moneza Verification</h2>

          <p>Your OTP is:</p>

          <h1>${otp}</h1>

          <p>OTP valid for 5 minutes.</p>

        </div>

      `,

    });

  } catch (error) {

    console.log(error);

  }
}