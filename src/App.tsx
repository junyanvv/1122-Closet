import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navigation from "@/components/Navigation"
import Home from "@/pages/Home"
import ClosetManager from "@/components/ClosetManager"
import AIStylist from "@/components/AIStylist"
import Marketplace from "@/components/Marketplace"
import Community from "@/components/Community"

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <main className="pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/closet" element={<ClosetManager />} />
            <Route path="/stylist" element={<AIStylist />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/community" element={<Community />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}
