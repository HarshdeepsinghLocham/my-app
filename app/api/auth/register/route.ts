import User from "@/modles/User";
import { connectToDatabase } from "@/utils/db";
import { NextRequest, NextResponse } from "next/server";


export async function POST(request: NextRequest) {
    try {
        const { email, password } = await request.json()
        if (!email || !password) {
            return NextResponse.json(
                { error: "Email and password are required" },
                { status: 400 }
            )
        }
        // check user
        await connectToDatabase()
        const existingUSer = await User.findOne({ email })
        if (existingUSer) {
            return NextResponse.json(
                { error: "User is already registered" }
            )
        }
        await User.create({
            email,
            password
        })
        return NextResponse.json(
            { message: "User registered successfully" },
            { status: 200 }
        )

    } catch (error) {
        console.log("registation error", error)
        return NextResponse.json(
            { error: "falied to register user" }
        )
    }
}