import React from 'react'
import Container from '../common/Container'
import Flex from '../common/Flex'
import Image from '../common/Image'
import Logo from '../../assets/logo.png'
import { Link } from 'react-router-dom'

const Header = () => {
    return (
        <div className="py-8 bg-gray-200">
            <Container>
                <Flex className="justify-between">
                    <div className=" w-1/3">
                        <Image src={Logo} alt="" />
                    </div>
                    <div className=" w-2/3">
                        <ul className='flex items-center gap-x-5 '>
                            <li className="text-[14px] font-normal hover:font-bold text-[#767676] hover:text-black duration-400" >
                                <Link to="/">Home</Link>
                            </li>
                            <li className="text-[14px] font-normal hover:font-bold text-[#767676] hover:text-black duration-400" >
                                <Link to="/">Shop</Link>
                            </li>
                            <li className="text-[14px] font-normal hover:font-bold text-[#767676] hover:text-black duration-400">
                                <Link to="/">About</Link>
                            </li>
                            <li className="text-[14px] font-normal hover:font-bold text-[#767676] hover:text-black duration-400">
                                <Link to="/">Contact</Link>
                            </li>
                        </ul>
                    </div>


                </Flex>
            </Container>
        </div>
         


    )
}

export default Header