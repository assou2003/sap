"use client"

/** React MUI Imports */
import { Button, colors, ListItemText, Avatar, List, Typography, ListItem, ListItemAvatar, Paper } from "@mui/material"
/** Next Imports */
import Image from "next/image"
/** React Imports */
import { useState } from "react"
/** Next Nagivation */
import { useRouter } from "next/navigation"
import { AdjustOutlined, CenterFocusStrongOutlined, Circle } from "@mui/icons-material"

export default function Page() {
  /** */
  const router = useRouter()
  /** List */
  let [list, setList] = useState([
    { id: 1, pseudo: 'Alice Johnson', gender: "Male", country: "USA", greeting: "Hi everyone...", isOnline: true },
    { id: 2, pseudo: 'Alice Johnson', gender: "Female", country: "Singapore", greeting: "Hi everyone...", isOnline: true },
    { id: 3, pseudo: 'Alice Johnson', gender: "Male", country: "France", greeting: "Hi everyone...", isOnline: false },
    { id: 4, pseudo: 'Alice Johnson', gender: "Female", country: "Singapore", greeting: "Hi everyone...", isOnline: true },
    { id: 5, pseudo: 'Alice Johnson', gender: "Female", country: "Singapore", greeting: "Hi everyone...", isOnline: true },
    { id: 6, pseudo: 'Alice Johnson', gender: "Male", country: "Morocco", greeting: "Hi everyone...", isOnline: false },
    { id: 7, pseudo: 'Alice Johnson', gender: "Female", country: "USA", greeting: "Hi everyone...", isOnline: true },
    { id: 8, pseudo: 'Alice Johnson', gender: "Male", country: "USA", greeting: "Hi everyone...", isOnline: true },
    { id: 9, pseudo: 'Alice Johnson', gender: "Female", country: "Singapore", greeting: "Hi everyone...", isOnline: true },
    { id: 10, pseudo: 'Alice Johnson', gender: "Male", country: "France", greeting: "Hi everyone...", isOnline: false },
    { id: 11, pseudo: 'Alice Johnson', gender: "Female", country: "Singapore", greeting: "Hi everyone...", isOnline: true },
    { id: 12, pseudo: 'Alice Johnson', gender: "Female", country: "Singapore", greeting: "Hi everyone...", isOnline: true },
    { id: 13, pseudo: 'Alice Johnson', gender: "Male", country: "Morocco", greeting: "Hi everyone...", isOnline: false },
    { id: 12, pseudo: 'Alice Johnson', gender: "Female", country: "USA", greeting: "Hi everyone...", isOnline: true },
  ])


  return(
    <List sx={{ py: 0 }}>
      {
        list.map(function(item){
          let mainInfos = item.pseudo.concat(" - ").concat(item.country)
          return(
            <Paper sx={{mb: 1}}>
              <ListItem key={item.id} secondaryAction={<Circle sx={{ color: (item.isOnline) ? colors.green[500] : colors.red[500]}}/>}>
                <ListItemAvatar>
                  <Avatar variant="rounded" sx={{ bgcolor: (item.gender === "Male" ? colors.blue[800] :colors.red[600])}}>
                    { item.pseudo.charAt(0).toUpperCase() }
                  </Avatar>
                </ListItemAvatar>
                <ListItemText primary={<Typography variant="subtitle1">{mainInfos}</Typography>} secondary={item.greeting}/>
              </ListItem>
            </Paper>
          )
        })
      } 
    </List>
  ) 
}
