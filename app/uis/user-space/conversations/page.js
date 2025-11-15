"use client"

/** React MUI Imports */
import { Button, colors, ListItemText, Avatar, List, Typography, ListItem, ListItemAvatar, Paper, Badge } from "@mui/material"
/** Next Imports */
import Image from "next/image"
/** React Imports */
import { useState } from "react"
/** Next Nagivation */
import { useRouter } from "next/navigation"
/** Icons Imports */
import { AdjustOutlined, CenterFocusStrongOutlined, Circle, MailOutline } from "@mui/icons-material"
/** Moment Imports */
import moment from "moment"

export default function Page() {
  /** */
  const router = useRouter()
  /** List */
  let [list, setList] = useState([
    { id: 1, pseudo: 'Alice Johnson', gender: "Male", country: "USA", unreadMessages: 3, dateTime: "2025-06-06 12:22", isOnline: true },
    { id: 2, pseudo: 'Alice Johnson', gender: "Female", country: "Singapore", unreadMessages: 0, dateTime: "2025-06-26 02:32", isOnline: true },
    { id: 3, pseudo: 'Alice Johnson', gender: "Male", country: "France", unreadMessages: 10, dateTime: "2025-09-06 12:22", isOnline: false },
    { id: 4, pseudo: 'Alice Johnson', gender: "Female", country: "Singapore", unreadMessages: 1, dateTime: "2025-02-16 02:22", isOnline: true },
  ])


  return(
    <List sx={{ py: 0 }}>
      {
        list.map(function(item){
          let mainInfos = item.pseudo.concat(" - ").concat(item.country)
          let unreadMessagesBadge = (item.unreadMessages > 0) && <Badge badgeContent={item.unreadMessages} color="secondary"><MailOutline color="action" /></Badge>
          return(
            <Paper sx={{mb: 1}}>
              <ListItem key={item.id} secondaryAction={unreadMessagesBadge}>
                <ListItemAvatar>
                  <Avatar variant="rounded" sx={{ bgcolor: (item.gender === "Male" ? colors.blue[800] :colors.red[600])}}>
                    { item.pseudo.charAt(0).toUpperCase() }
                  </Avatar>
                </ListItemAvatar>
                <ListItemText primary={<Typography variant="subtitle1">{mainInfos}</Typography>} secondary={moment(item.dateTime).format("DD/MM/YYYY hh:mm")}/>
              </ListItem>
            </Paper>
          )
        })
      } 
    </List>
  ) 
}
