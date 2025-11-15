"use client"

/** React MUI Imports */
import { Button, colors, Container, Stack, TextField, Typography } from "@mui/material"
/** Next Imports */
import Image from "next/image"
/** React Imports */
import { useState } from "react"
/** Next Nagivation */
import { useRouter } from "next/navigation"

export default function Page() {
  const router = useRouter()

  /** States */
  let [email, setEmail] = useState()
  let [password, setPassword] = useState()

  /** Handlers */
  const handleEmailChange = function(event){
    setEmail(event.target.value)
  }

  const handlePasswordChange = function(event){
    setPassword(event.target.value)
  }
  
  /** Actions */
  const handleLogin = function(event){
    event.preventDefault()
    /** Regiser Space */
    router.push("/uis/user-space")
  }

  const handleRecover = function(event){
    
  }

  const handleRegister = function(event){
    event.preventDefault()
    /** Regiser Space */
    router.push("/uis/register-screen")
  }

  return(
    <Container maxWidth="sm">
      <Stack direction={"column"} spacing={3} justifyContent={"space-around"} alignItems={"center"} >
        <Image src={"/images/illustration.jpg"} alt="Chocolat Social" height={300} width={300}/>
        <Stack direction={"column"} spacing={1} alignSelf={"stretch"} >
          <Typography variant="h5" textAlign={"center"}>
            Welcome to Chocolat Social
          </Typography>
          <Typography variant="body2" textAlign={"center"}>
            Welcome to Chocolat Social Welcome to Chocolat Social  Welcome to Chocolat Social Welcome to Chocolat Social Welcome to Chocolat Social 
          </Typography>
          <Typography variant="button" textAlign={"center"}>
            Login or Create an Account
          </Typography>
        </Stack>
        <Stack direction={"column"} spacing={1} alignSelf={"stretch"} >
          <TextField value={email} onChange={handleEmailChange}  variant="outlined" placeholder="Email"/>
          <TextField value={password} onChange={handlePasswordChange} variant="outlined" placeholder="Pasword"/>

          <Button variant="contained" size="large" disableElevation onClick={handleLogin}>Login</Button>
          <Button variant="outlined" size="large" disableElevation onClick={handleRegister}>Register</Button>
          <Button variant="text" size="large" disableElevation onClick={handleRecover}>Recover Account</Button>
        </Stack>
      </Stack>
    </Container>
  ) 
}
