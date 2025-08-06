"use client"
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

function HeaderPage() {
    const [navbar, setnavbar] = useState(false);
    console.log(navbar)
    const toggle = () => {
        setnavbar(prev => !prev)
    }
    return (
        <div className='sticky top-0'>
            <div className='hidden md:block'>
                <header className="bg-white shadow-md px-4 py-3">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex justify-center sm:justify-start">
                            <Link href="/">
                                <Image
                                    src="/assets/logo.png"
                                    width={120}
                                    height={40}
                                    alt="Logo"
                                    className="rounded-xl cursor-pointer"
                                />
                            </Link>
                        </div>

                        <nav>
                            <ul className="flex flex-col sm:flex-row gap-3 items-center">
                                <li>
                                    <Link href="/donor-request">
                                        <span className="bg-amber-500 hover:bg-amber-600 transition-colors px-4 py-2 rounded-2xl text-white cursor-pointer text-sm sm:text-base">
                                            Request as Donor
                                        </span>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/request-donation">
                                        <span className="bg-amber-500 hover:bg-amber-600 transition-colors px-4 py-2 rounded-2xl text-white cursor-pointer text-sm sm:text-base">
                                            Request Donation
                                        </span>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/ui/login">
                                        <span className="bg-amber-500 hover:bg-amber-600 transition-colors px-4 py-2 rounded-2xl text-white cursor-pointer text-sm sm:text-base">
                                            Login
                                        </span>
                                    </Link>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </header>
            </div>
            <div className='md:hidden'>
                <div className="flex justify-between sm:justify-start ">
                    <Link href="/">
                        <Image
                            src="/assets/logo.png"
                            width={60}
                            height={40}
                            alt="Logo"
                            className="rounded-xl cursor-pointer"
                        />
                    </Link>

                    <span className='flex justify-end m-4' onClick={toggle}><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="20" height="20" viewBox="0 0 50 50">
                        <path d="M 0 7.5 L 0 12.5 L 50 12.5 L 50 7.5 Z M 0 22.5 L 0 27.5 L 50 27.5 L 50 22.5 Z M 0 37.5 L 0 42.5 L 50 42.5 L 50 37.5 Z"></path>
                    </svg></span>
                </div>

                {
                    navbar && (
                        <header className="bg-white shadow-md px-4 py-3">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">


                                <nav>
                                    <ul className="flex flex-col sm:flex-row gap-3 items-center">
                                        <li>
                                            <Link href="/donor-request">
                                                <span className="bg-amber-500 hover:bg-amber-600 transition-colors px-4 py-2 rounded-2xl text-white cursor-pointer text-sm sm:text-base">
                                                    Request as Donor
                                                </span>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/request-donation">
                                                <span className="bg-amber-500 hover:bg-amber-600 transition-colors px-4 py-2 rounded-2xl text-white cursor-pointer text-sm sm:text-base">
                                                    Request Donation
                                                </span>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/ui/login">
                                                <span className="bg-amber-500 hover:bg-amber-600 transition-colors px-4 py-2 rounded-2xl text-white cursor-pointer text-sm sm:text-base">
                                                    Login
                                                </span>
                                            </Link>
                                        </li>
                                    </ul>
                                </nav>
                            </div>
                        </header>
                    )
                }
            </div>
        </div>
    );
}

export default HeaderPage;
