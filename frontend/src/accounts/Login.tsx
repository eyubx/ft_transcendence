
import type { JSX } from 'react'

const Login = (): JSX.Element => {

    return (
        <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
            <div className="flex items-center justify-center p-6 md:p-12 ring-1 ring-green-600">
                <div className="w-full max-w-md ring-1 ">
                    <img className="w-64 h-auto mb-8" alt="Logo" src="/images/Logo.png"/>
                    <span className="mb-8 text-gray-700">
                        Enter your email and password to access your account
                    </span>
                    <div></div>
                </div>
            </div>
            <div className="relative hidden md:block">Helloooo</div>
        </div>
    )
}

export default Login;