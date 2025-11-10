

import React, { useEffect } from 'react'
import adviceStyle from "./advice.module.css"
import axios from 'axios'
import { useQuery } from 'react-query'
import Loading from '../LOADING/Loading'
import img from "../Images/pattern-divider-desktop.svg"
import iconBtn from "../Images/icon-dice.svg"
import Aos from 'aos'
import "aos/dist/aos.css"
import { RotatingLines } from 'react-loader-spinner'

function AdviceGenerator() {

    
    useEffect(()=>{
        Aos.init({  duration : 1500 , easing : "ease-in-out"})
    },[])



    async function getAdvice() {
        let {data} = await axios.get("https://api.adviceslip.com/advice")
        return data
    }


    let { data , isError , isLoading , refetch , isFetching } = useQuery("getAdvice" , getAdvice)


    if (isLoading) {
        return <Loading/>
    }


    if (isError) {
        return <div className={adviceStyle.err}>
                <h2>error</h2>
                <p>Something went wrong while fetching the advice. Please try again</p>
                <button onClick={refetch}>حاول مره اخري</button>
            </div>
        
    }



    let advice = data.slip.advice

    

    return <>
    
    <div className={`${adviceStyle.container}`}>


        <div data-aos="flip-down" className={`${adviceStyle.adviceBox}`}>

            <h1>advice #{data.slip.id}</h1>

                    <p className={`${adviceStyle.advice}`} >   
                    
                        {advice} 
                    
                    </p>


            <img src={img} className={adviceStyle.dividerImg} alt="dividerImg" />

            <button onClick={refetch} className={`${adviceStyle.btn}`}>

                {isFetching  ? <RotatingLines
                    visible={true}
                    height="20"
                    width="20"
                    color="white"
                    strokeWidth="5"
                    animationDuration="0.75"
                    ariaLabel="rotating-lines-loading"
                    wrapperStyle={{}}
                    wrapperClass=""
                    /> : <img src={iconBtn} alt="iconBtn" /> }

                    </button> 
        </div>
    </div>
    
    </>
}

export default AdviceGenerator
