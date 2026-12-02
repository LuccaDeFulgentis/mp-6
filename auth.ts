import NextAuth from "next-auth";
import GitHub from "@auth/core/providers/github";

export const { handlers, auth } = NextAuth({
    providers: [
        GitHub({
            authorization: {
                params: {
                    scope: "read:user user:email" //Request github for Least access reading username and email
                }
            }
        })
    ],
});