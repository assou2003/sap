"use client"
import { 
  Height, MapOutlined, MessageOutlined, PeopleOutline, MenuOutlined, Settings, PeopleOutlined, 
  SpaceBarOutlined, PictureAsPdfRounded, ListAltOutlined, CardMembership, CardTravelOutlined, 
  Person2Outlined, SettingsOutlined, Tour 
} from "@mui/icons-material";
import { 
  AppBar, Grid, BottomNavigation, BottomNavigationAction, Box, Button, IconButton, Stack, 
  Toolbar, Typography, colors, Paper 
} from "@mui/material";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RootLayout({ children }) {
  const router = useRouter();

  function loadScreen(event, screenURL){
    event.preventDefault();
    router.push(screenURL);
  }

  let [value, setValue] = useState(0);

  return (
    <Box sx={{ position:"absolute", top: 0, left: 0, bottom: 0, right: 0}}>
      <Box sx={{ position:"relative", top: 0, left: 0, bottom: 0, right: 0, display: 'flex', flexDirection: 'column', height: '100vh', width: '100%', overflow: 'hidden' }}>    

        {/* App Bar */}
        <Box>
          <AppBar position="static">
            <Toolbar>
              <Typography sx={{ fontSize: 18, fontWeight: 700, flexGrow: 1}}>
                Social App Test 
              </Typography>
              <Stack direction={"row"}>
                <Button onClick={(e)=>loadScreen(e, "/frontend/user-space/settings")} size="large" sx={{ ml: 2 }}>
                  Academy
                </Button>
                <Button onClick={(e)=>loadScreen(e, "/frontend/user-space/settings")} size="large" sx={{ ml: 2 }}>
                  Social
                </Button>
                <Button onClick={(e)=>loadScreen(e, "/frontend/user-space/settings")} size="large" sx={{ ml: 2 }}>
                  Pay
                </Button>
                {/* Map Button */}
                <Button 
                  onClick={(e) => loadScreen(e, "/uis/user-space/position")} 
                  size="large" 
                  sx={{ ml: 2 }}
                  startIcon={<MapOutlined />}
                >
                  Map
                </Button>
                <IconButton onClick={(e)=>loadScreen(e, "/frontend/user-space/settings")} size="large" edge="end" sx={{ ml: 2 }}>
                  <SettingsOutlined />
                </IconButton>
                <IconButton onClick={(e)=>loadScreen(e, "/frontend/user-space/profile")} size="large" edge="end" sx={{ ml: 2 }}>
                  <Person2Outlined />
                </IconButton>
              </Stack>
            </Toolbar>
          </AppBar>
        </Box>

        {/* Children */}
        <Box sx={{ flex: 1, overflowY: 'auto', p: 1, '&::-webkit-scrollbar': {display: 'none'}, scrollbarWidth: 'none' }}>
          {children}
        </Box>

        {/* Bottom Navigation */}
        <Box>
          <Paper elevation={2}>
            <BottomNavigation showLabels value={value} onChange={(event, newValue) => setValue(newValue)}>
              <BottomNavigationAction onClick={(e)=>loadScreen(e, "/frontend/user-space")} label="People" icon={<PeopleOutline/>} />
              <BottomNavigationAction onClick={(e)=>loadScreen(e, "/frontend/user-space/conversations")} label="Conversations" icon={<MessageOutlined/>}/>
              <BottomNavigationAction onClick={(e)=>loadScreen(e, "/frontend/user-space/wall")} label="Wall" icon={<CardTravelOutlined/>}/>
            </BottomNavigation>
          </Paper>
        </Box>
      </Box>
    </Box>   
  )
}