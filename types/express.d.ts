import type { User as prismaUser } from "../generated/prisma"

declare global {
    namespace Express {
        /*passport js types already declares a user property on Request object with an interface named User
          extending it with prisma's user type lets us use the properties on userModel */
        interface User extends prismaUser {}
    }
}

export {}