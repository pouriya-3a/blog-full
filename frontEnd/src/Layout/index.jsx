import { Stack } from '@mui/material'
import React from 'react'
import { Outlet } from 'react-router-dom'
import SideBar from './SideBar'

export default function Layout() {
  return (
    <Stack direction={"row-reverse"}>
      <SideBar />
      <Outlet />
    </Stack>
  )
}
