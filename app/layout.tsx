import "./globals.css";
import Layout, { Content, Footer, Header } from "antd/es/layout/layout";
import { Menu } from "antd";
import Link from "next/dist/client/link";

const items = [
    { key: "home", label: <Link href={"/"}>Home</Link> },
    { key: "books", label: <Link href={"/books"}>Books</Link> },
]

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
        <body>
        <Layout style={{ minHeight: "100vh" }}>
            <Header>
                <Menu
                    theme="dark"
                    mode="horizontal"
                    items={items}
                    style={{ flex: 1, minWidth: 0 }}
                />
            </Header>
            <Content style={{ padding: "12px 48px" }}>{children}</Content>
            <Footer style={{ textAlign: "center" }}>
                Book Store 2025 Created by Gor Saroyan
            </Footer>
        </Layout>
        </body>
        </html>
    );
}
