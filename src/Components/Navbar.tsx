import { useQueryClient } from '@tanstack/react-query'

import logo from '../assets/route.svg'
import { Dropdown, Label, Tabs } from '@heroui/react'
import { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authContext } from '../Context/AuthContext'
import { userContext } from '../Context/UserContext'
import { Bell, House, Menu, User } from 'lucide-react'
export default function Navbar() {

const {user , setUser} = useContext(userContext)!
   const {setIsLoggedIn,setUserToken} = useContext(authContext)!
  let navigate = useNavigate()
  const client = useQueryClient()
  function logoutUser(){
    localStorage.removeItem('userToken');
    navigate('/login')
    setIsLoggedIn(false)
    setUserToken(null)
    setUser(null)
    client.clear()
  }
    return <> <nav className='bg-gray-400 p-3 sm:p-4 sticky top-0 inset-e-0 inset-s-0 z-9999'>

            <div className="container mx-auto flex flex-wrap justify-between items-center gap-3">
                <div className="nav-logo">
                    <img src={logo} className="w-14 sm:w-20" alt="" />
                </div>
                <div className="nav-links order-last flex w-full justify-center md:order-none md:w-auto">
                    <Tabs className="w-full max-w-md">
                        <Tabs.ListContainer>
                            <Tabs.List aria-label="Options">
                                <Tabs.Tab id="feed">
                                    <Link to={"/"}>
                                       <House size={18} /> 
                                    </Link>
                                    <Tabs.Indicator />
                                </Tabs.Tab>
                                <Tabs.Tab id="profile">
                                    <Link to={"/profile"}>
                                        <User size={18}/>
                                    </Link>
                                    <Tabs.Indicator />
                                </Tabs.Tab>
                            <Tabs.Tab id="notifications">
                                <Link to={"/notifications"}>
                                    <Bell size={18} />
                                </Link>
                                    
                                    <Tabs.Indicator />
                                </Tabs.Tab>
                            </Tabs.List>
                        </Tabs.ListContainer>
                    </Tabs>
                </div>
                <div className="nav-actions">
                <Dropdown>
                    <Dropdown.Trigger>
                        
                        <span className="cursor-pointer flex gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg">
                           <Menu/> <span className="hidden max-w-40 truncate sm:inline">Hi {user?.name}</span>
                           <span className='flex'><img src={user?.photo} width={30} height={30}/></span>
                        </span>
                    </Dropdown.Trigger>

                    <Dropdown.Popover>
                        <Dropdown.Menu onAction={(key) => console.log(`Selected: ${key}`)}>
                            <Dropdown.Item id="profile" textValue="profile" onClick={()=>navigate('/profile')}>
                                <Label>Profile</Label>
                            </Dropdown.Item>

                            <Dropdown.Item id="settings" textValue="Settings" onClick={()=>navigate('/profile')}>
                                <Label>Settings</Label>
                            </Dropdown.Item>

                            <Dropdown.Item  onClick={logoutUser} id="logout" textValue="logout" variant="danger">
                                <Label>Logout</Label>
                            </Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown.Popover>
                </Dropdown>
                </div>
            </div>
        </nav>
    </>
}
