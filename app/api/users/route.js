/** Next Imports */
import { NextResponse } from "next/server"
/** Data Models Imports */
import { User } from "../models.js"

/** POST Method */
export async function POST(request) {
    let result = {}
    
    try {
        /** Getting Params from Link */
        const operation = request.nextUrl.searchParams.get("operation")
     
        if (operation === "create"){
            /** Gettingt the Body */
            const data = await request.json()
            /** Calling MongoDB Service */
            result = await User.create(data)
        }

        if (operation === "login"){
            /** Gettingt the Body */
            const data = await request.json()
            /** Calling MongoDB Service */
            result = await User.find({email: data.email , password: data.password})
        }

        if (operation === "update"){

        }

        if (operation === "recover"){

        }

        if (operation === "get-all-users"){

        }

  //
    }
    catch (error) {
        return NextResponse.json({ error }, { status: 500 })
    } 
    finally {
        return NextResponse.json({ result })
    }
}