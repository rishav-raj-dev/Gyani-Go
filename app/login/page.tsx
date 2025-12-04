'use client'

import { useState, use } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { authAPI, sessionStorage } from '@/lib/api-client'

export default function LoginPage({ searchParams }: { searchParams: Promise<{ message?: string }> }) {
    const params = use(searchParams)
    const router = useRouter()
    const [error, setError] = useState('')
    const [isPending, setIsPending] = useState(false)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError('')
        setIsPending(true)

        const formData = new FormData(e.currentTarget)
        const email = formData.get('email') as string
        const password = formData.get('password') as string

        try {
            const response = await authAPI.login(email, password)
            sessionStorage.setSession(response.session.access_token, response.session.refresh_token)
            router.push('/')
            router.refresh()
        } catch (err: any) {
            setError(err.message || 'Login failed')
        } finally {
            setIsPending(false)
        }
    }

    return (
        <div className="flex min-h-[80vh] flex-col items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md space-y-8 rounded-2xl bg-white p-8 shadow-xl border-4 border-primary/20"
            >
                <div className="text-center">
                    <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground">
                        Welcome Back!
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Sign in to continue your adventure
                    </p>
                </div>

                {params.message && (
                    <div className="rounded-lg bg-green-50 p-4 text-sm text-green-700 border border-green-200">
                        {params.message}
                    </div>
                )}

                {error && (
                    <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700 border border-red-200">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                                Email address
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                className="mt-1 block w-full rounded-xl border-2 border-gray-200 px-4 py-3 shadow-sm focus:border-primary focus:ring-primary sm:text-sm outline-none transition-colors"
                                placeholder="you@example.com"
                            />
                        </div>
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                                Password
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                required
                                className="mt-1 block w-full rounded-xl border-2 border-gray-200 px-4 py-3 shadow-sm focus:border-primary focus:ring-primary sm:text-sm outline-none transition-colors"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isPending}
                        className="group relative flex w-full justify-center rounded-xl bg-primary px-4 py-3 text-sm font-bold text-foreground hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 shadow-[0_4px_0_0_rgba(0,0,0,0.1)] active:shadow-none active:translate-y-[4px] transition-all disabled:opacity-70"
                    >
                        {isPending ? 'Signing in...' : 'Sign in'}
                    </button>

                    <div className="text-center text-sm">
                        <span className="text-gray-500">Don't have an account? </span>
                        <Link href="/signup" className="font-bold text-primary hover:text-primary/80">
                            Sign up
                        </Link>
                    </div>
                </form>
            </motion.div >
        </div >
    )
}
