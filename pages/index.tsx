import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import TodoApp from "@/components/TodoApp/TodoApp";
import Head from "next/head";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <>
      <Head>
        <title>Todo App</title>
      </Head>
      <TodoApp />;
    </>
  );
}
