import { NextResponse } from "next/server";
import db from "@/lib/mysql";

export async function POST(req) {

  try {

    const { email, otp } =
      await req.json();

    // FIND USER

    const [users] =
      await db.query(

        "SELECT * FROM users WHERE email = ?",

        [email]
      );

    if (users.length === 0) {

      return NextResponse.json({

        success: false,
        message: "User not found",

      });
    }

    const user = users[0];

    // CHECK OTP

    if (user.otp !== otp) {

      return NextResponse.json({

        success: false,
        message: "Invalid OTP",

      });
    }

    // VERIFY USER

    await db.query(

      "UPDATE users SET is_verified = 1 WHERE email = ?",

      [email]
    );

    return NextResponse.json({

      success: true,
      message: "OTP Verified Successfully",

    });

  } catch (error) {

    console.log(error);

    return NextResponse.json({

      success: false,
      message: "Server Error",

    });
  }
}