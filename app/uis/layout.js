"use client"

/** React Imports */
import * as React from 'react'

/** Hook Imports */
import { useState, useEffect } from 'react'

/** Next Imports */
import { useRouter } from 'next/navigation'

/** Colors Imports */
import { blueGrey, green, grey, purple, yellow } from '@mui/material/colors'

/** MUI Imports */
import { AppBar, Avatar, Badge, Box, Button, Container, CssBaseline, Divider, Drawer, IconButton, List, ListItem, ListItemButton, ListItemIcon, ListItemText, ListSubheader,  MenuIcon, Paper, Stack, Toolbar, Typography, ThemeProvider } from '@mui/material'

/** Icons Imports */
import { AddTaskOutlined, AdsClickOutlined, AnalyticsOutlined, CategoryOutlined, CommentOutlined, DonutSmallOutlined, GroupAddOutlined, InsightsOutlined, LogoutOutlined, NotificationAddOutlined, RocketLaunchOutlined, TableChartOutlined } from '@mui/icons-material'

/** Style Import */
import theme from "./style"

/** Layout */
export default function RootLayout({ children }) {
  return (
    <ThemeProvider theme={theme}>
      <html lang="fr">
        <body>{children}</body>
      </html>
    </ThemeProvider>
  )
}
