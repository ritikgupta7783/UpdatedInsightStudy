import React from 'react'
import { useAuthStore } from '../store/useAuthstore.js';
import { LogOut } from 'lucide-react';

const Userdashboard = () => {

  const { logout } = useAuthStore();

  return (
    <button className="flex gap-2 items-center" onClick={logout}>
      <LogOut className="size-5" />
      <span className="hidden sm:inline">Logout</span>
    </button>
  )
}

export default Userdashboard