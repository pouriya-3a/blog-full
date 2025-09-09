import { Stack } from '@mui/material'
import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout() {
  return (
    <Stack>
        <Navbar />
        <Outlet />
        <Footer />
    </Stack>
  )
}
