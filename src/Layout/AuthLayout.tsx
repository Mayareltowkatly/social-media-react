import React from 'react'
import { Outlet } from 'react-router'
import Authintro from '../components/Authintro'
import {Tabs} from "@heroui/react";


export default function AuthLayout() {
  return (
    <>
      <main className="min-h-screen flex items-center justify-center">
        <div className="container bg-blue-50 rounded-lg">
          <div className="row gap-4">
            <div className='col-span-6'>
                <Authintro/>
            </div>
            <div className='col-span-6'>
              {/* <Tabs className="w-full max-w-md">
                <Tabs.ListContainer>
                  <Tabs.List aria-label="Options">
                    <Tabs.Tab id="login">
                      Login
                      <Tabs.Indicator />
                    </Tabs.Tab>
                    <Tabs.Tab id="register">
                      Register
                      <Tabs.Indicator />
                    </Tabs.Tab>
                  </Tabs.List>
                </Tabs.ListContainer>  
              </Tabs> */}
              <Outlet/>
            </div>
          </div>
        </div>
      </main>
      
    </>
  )
}
