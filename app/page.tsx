import Image from "next/image";
import Header from "./components/header";
import Footer from "./components/footer";

export default function Home() {
  return (
    <div className="font-sans min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow flex flex-col items-center gap-6 text-center sm:items-start sm:text-left p-6 md:p-12">
        <h1>aqui sera empezar a desarrollar</h1>
      </main>
      <Footer />
    </div>
  );
}
