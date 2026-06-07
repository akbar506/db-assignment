import { NextResponse, NextRequest } from "next/server";
import { db } from "@/lib/db";

export async function POST(request: NextRequest) {
    try {
        const { name, id, email, age, gender, degree } = await request.json();

        await db.user.create({
            data: {
                id,
                name,
                email,
                age: parseInt(age),
                gender,
                degree
            }
        })

        return NextResponse.json({
            message: "User added successfully",
            status: 201,
        })

    } catch (error) {
        console.error("Error adding user:", error);
    }
}

export async function GET() {
    try {
        const users = await db.user.findMany();
        return NextResponse.json(users);
    } catch (error) {
        console.error("Error fetching users:", error);
    }
}