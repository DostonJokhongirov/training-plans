import "@/style/globals.scss";
import { ReactNode } from "react";
import { montserrat, gilroy, raleway } from "@/style/fonts";
import { Nav } from "./ui/globals/nav/Nav.component";
import { ReduxProvider } from "./store/provider";

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en" className={`${montserrat.variable} ${gilroy.variable} ${raleway.variable} antialiased`}>
            <body className="bg-gray-bg">
                <ReduxProvider>
                    <header>
                        <Nav className="" />
                    </header>
                    {children}
                </ReduxProvider>
            </body>
        </html>
    );
}
