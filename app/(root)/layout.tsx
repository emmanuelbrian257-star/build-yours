import React,{ReactNode} from "react"
import { LenisProvider } from "@/providers/lenis"
import  StoreProvider  from "@/providers/StoreProvider"


export const metadata={
    title:'Buildyours',
    description:'Buildyours application'
}

const layout=({children}:{children:ReactNode})=>{
    return(                
        <LenisProvider>
            <main>
                <StoreProvider>
                    {children}
                </StoreProvider>
            </main>
        </LenisProvider>
    )
}

export default layout