import { Stack, Typography } from '@mui/material'
import React from 'react'

export default function Header({text}) {
    
  return (
    <Stack m={"3rem"}>
        <Typography sx={{fontWeight:"bold"}} variant='h6' color='primary'>
            {text}
        </Typography>
    </Stack>
  )
}
