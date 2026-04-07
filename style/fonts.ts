import localFont from "next/font/local";

const montserrat = localFont({
    src: [
        {
            path: "../app/fonts/Montserrat-Bold.woff2",
            weight: "700",
            style: "normal"
        },
        {
            path: "../app/fonts/Montserrat-SemiBold.woff2",
            weight: "600",
            style: "normal"
        },
        {
            path: "../app/fonts/Montserrat-Medium.woff2",
            weight: "500",
            style: "normal"
        },
        {
            path: "../app/fonts/Montserrat-Regular.woff2",
            weight: "400",
            style: "normal"
        },
    ],
    variable: "--font-montserrat"
})

const raleway = localFont({
    src: "../app/fonts/Raleway-Bold.woff2",
    variable: "--font-raleway"
})
const gilroy = localFont({
    src: "../app/fonts/Gilroy-Medium.woff2",
    variable: "--font-gilroy"
})

export { montserrat, raleway, gilroy }