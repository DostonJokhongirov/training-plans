import "@/style/globals.scss";
import { ReactNode } from "react";
import { montserrat, gilroy, raleway } from "@/style/fonts";
import { Nav } from "./ui/globals/nav/Nav.component";

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en" className={`${montserrat.variable} ${gilroy.variable} ${raleway.variable} antialiased`}>
            <body className="bg-gray-bg">
                <header>
                    <Nav className="" />
                </header>
                {children}
            </body>
        </html>
    );
}
