

import React from 'react'
import loadingStyle from "./loading.module.css"
import { BallTriangle } from 'react-loader-spinner'

function Loading() {
    return <>
    
    <div className={loadingStyle.container}>
        <BallTriangle
            height={100}
            width={100}
            radius={5}
            color="#4fa94d"
            ariaLabel="ball-triangle-loading"
            wrapperStyle={{}}
            wrapperClass=""
            visible={true}
            />
    </div>
    </>
}

export default Loading
