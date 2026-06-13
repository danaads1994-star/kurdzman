import Navbar from "@/components/Navbar";
import Homepage from "@/components/Homepage";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <Homepage />

      <Footer />
    </main>
  );
}