import { useState } from "react"
import { useSelector } from "react-redux"
import { Outlet } from "react-router-dom"
import { HiMenu, HiX } from "react-icons/hi"

import Sidebar from "../components/core/Dashboard/Sidebar"

function Dashboard() {
  const { loading: profileLoading } = useSelector((state) => state.profile)
  const { loading: authLoading } = useSelector((state) => state.auth)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  if (profileLoading || authLoading) {
    return (
      <div className="grid min-h-[calc(100vh-3.5rem)] place-items-center">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <div className="relative flex min-h-[calc(100vh-3.5rem)]">
      {/* Sidebar */}
      {sidebarOpen && <Sidebar />}
      
      {/* Main Content */}
      <div className="h-[calc(100vh-3.5rem)] flex-1 overflow-auto">
        {/* Toggle Button */}
        <div className="sticky top-0 z-10 bg-richblack-900 border-b border-richblack-700 px-4 py-2">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="flex items-center gap-2 rounded-lg bg-richblack-800 px-3 py-2 text-richblack-100 hover:bg-richblack-700 transition-colors"
          >
            {sidebarOpen ? <HiX className="text-lg" /> : <HiMenu className="text-lg" />}
            <span className="text-sm font-medium">
              {sidebarOpen ? "Hide Menu" : "Show Menu"}
            </span>
          </button>
        </div>
        
        <div className="mx-auto w-11/12 max-w-[1000px] py-10">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default Dashboard