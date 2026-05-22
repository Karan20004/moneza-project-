import { NextResponse } from "next/server";

import bcrypt from "bcryptjs";

import db from "@/lib/mysql";

import { sendEmail }
from "@/lib/sendEmail";

export async function POST(req) {

  try {

    const {
      name,
      email,
      password,
    } = await req.json();

    // CHECK USER

    const [existingUser] =
      await db.query(

        "SELECT * FROM users WHERE email = ?",

        [email]
      );

    if (existingUser.length > 0) {

      return NextResponse.json({

        success: false,

        message:
          "User already exists",

      });

    }

    // HASH PASSWORD

    const hashedPassword =
      await bcrypt.hash(password, 10);

    // GENERATE OTP

    const otp = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    // OTP EXPIRY

    const otpExpiry =
      new Date(Date.now() + 5 * 60 * 1000);

    // INSERT USER

    await db.query(

      `INSERT INTO users
      (name, email, password, otp, otpExpiry, isVerified)
      VALUES (?, ?, ?, ?, ?, ?)`,

      [

        name,
        email,
        hashedPassword,
        otp,
        otpExpiry,
        false,

      ]
    );

    // SEND EMAIL

    await sendEmail(email, otp);

    return NextResponse.json({

      success: true,

      message:
        "OTP Sent Successfully",

    });

  } catch (error) {

    console.log(error);

    return NextResponse.json({

      success: false,

      message:
        "Something went wrong",

    });

  }
}