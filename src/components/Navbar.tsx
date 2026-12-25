import { FiAlignJustify } from "react-icons/fi";
import logo from '../assets/logo.png'
import { IoHome } from "react-icons/io5";
import { FaUser } from "react-icons/fa";
import { CiLogout } from "react-icons/ci";
import { FiMessageCircle } from "react-icons/fi";
import {Label, Tabs} from "@heroui/react";
import { Button, Dropdown } from '@heroui/react'
import { Link, useLocation, useNavigate } from 'react-router';
import { authContext } from '../context/tokenContext';
import { useContext } from "react";


export default function Navbar() {
    const navigate = useNavigate()
    const {setToken} = useContext(authContext)
    const { pathname } = useLocation()
    const path = pathname.toLowerCase()

    function logoutUser(){
        localStorage.removeItem("userToken")
        setToken(null)
    }

    let activeTab = ""
        if (path === "/home") activeTab = "feed"
        if (path === "/profile") activeTab = "profile"
        if (path === "/notification") activeTab = "notifications"
  return (
    <div className="">
      <div className='container flex justify-between items-center mx-auto my-3 bg-indigo-100  p-2 rounded-full '>
        <div className='logo'>
            <img className="w-30" src={logo}></img>
        </div>
        <div className="links">
           <Tabs className="w-full max-w-md"  selectedKey={activeTab}>
                <Tabs.ListContainer>
                    <Tabs.List aria-label="Options">
                        <Tabs.Tab id="feed" className=" gap-1" onClick={()=>{
                            navigate("/home")
                        }}>
                            <IoHome />
                            Feed
                            <Tabs.Indicator />
                        </Tabs.Tab>
                        <Tabs.Tab id="profile" className="gap-1" onClick={()=>{
                            navigate("/Profile")
                        }}>
                            <FaUser />
                            Profile
                            <Tabs.Indicator />
                        </Tabs.Tab>
                        <Tabs.Tab id="notifications" className="gap-1" onClick={()=>{
                            navigate("/Notification")
                        }}>
                            <FiMessageCircle />
                            Notifications
                            <Tabs.Indicator />
                        </Tabs.Tab>
                    </Tabs.List>
                </Tabs.ListContainer>
            </Tabs>
        </div>
        <div className="action">
            <Dropdown>
                <Button isIconOnly aria-label="Menu" variant="secondary">
                    <FiAlignJustify />
                </Button>
                 <Dropdown.Popover>
                    <Dropdown.Menu >
                        <Dropdown.Item id="new-file" textValue="New file">
                            <Link to={"/Profile"}>Profile</Link>
                        </Dropdown.Item>
                        <Dropdown.Item id="settings" textValue="Settings" 
                            onClick={() => navigate("/settings")}>
                            <Label>Settings</Label>
                        </Dropdown.Item>
                        <Dropdown.Item onClick={()=>{
                            logoutUser()
                        }} id="edit-file" textValue="Edit file">
                            <Label className="text-purple-700 font-bold flex items-center">
                                <CiLogout />
                                <div className="ms-1">
                                Logout
                                </div>
                            </Label>
                        </Dropdown.Item>
                    </Dropdown.Menu>
                </Dropdown.Popover>
            </Dropdown>

        </div>
       </div>
    </div>
  )
}
