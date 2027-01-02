import { loginWithGoogle } from '../services/authService'

function Login() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#08090f] text-white">

      {/* Background lighting */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-violet-600/15 blur-[150px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-blue-600/15 blur-[150px]" />

      <div className="relative z-10 grid min-h-screen lg:grid-cols-2">

        {/* Left section */}
        <section className="hidden flex-col justify-between p-14 xl:p-20 lg:flex">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 shadow-lg shadow-violet-500/20">
              <span className="text-2xl font-bold">F</span>
            </div>
            <span className="text-2xl font-semibold tracking-wide">
              Flux
            </span>
          </div>

          {/* Main content */}
          <div className="max-w-xl">

            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/5 px-4 py-2 text-sm text-violet-300">
              <span className="h-2 w-2 rounded-full bg-violet-400" />
              Intelligent Cloud Management
            </div>

            <h1 className="mb-7 text-5xl font-bold leading-tight xl:text-6xl">
              Optimize your cloud.
              <span className="mt-2 block bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                Maximize your potential.
              </span>
            </h1>

            <p className="max-w-lg text-lg leading-relaxed text-slate-400">
              Get complete visibility into your AWS infrastructure.
              Discover unused resources, identify optimization
              opportunities, and take control of cloud spending.
            </p>

            {/* Feature cards */}
            <div className="mt-12 space-y-5">

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-xl text-violet-300">
                  ◈
                </div>
                <div>
                  <h3 className="font-medium">Infrastructure Visibility</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Monitor AWS resources from one dashboard.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-xl text-blue-300">
                  ↗
                </div>
                <div>
                  <h3 className="font-medium">Cost Optimization</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Identify potential savings and resource waste.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-500/10 text-xl text-cyan-300">
                  ⛨
                </div>
                <div>
                  <h3 className="font-medium">Secure AWS Access</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Designed around read-only IAM permissions.
                  </p>
                </div>
              </div>

            </div>
          </div>

          <p className="text-xs text-slate-600">
            © 2026 Flux. Built for smarter cloud management.
          </p>
        </section>

        {/* Right section */}
        <section className="flex min-h-screen items-center justify-center px-5 py-12 lg:px-12">

          <div className="w-full max-w-md">

            {/* Mobile logo */}
            <div className="mb-10 flex items-center justify-center gap-3 lg:hidden">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500">
                <span className="text-2xl font-bold">F</span>
              </div>
              <span className="text-2xl font-semibold">Flux</span>
            </div>

            {/* Glass login card */}
            <div className="rounded-3xl border border-white/10 bg-white/[0.045] p-8 shadow-2xl shadow-black/40 backdrop-blur-2xl sm:p-10">

              <div className="mb-9">

                <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-500/15 to-blue-500/15 text-3xl text-violet-300">
                  ✦
                </div>

                <p className="mb-3 text-sm font-medium tracking-widest text-violet-300">
                  YOUR WORKSPACE
                </p>

                <h2 className="mb-3 text-3xl font-semibold tracking-tight">
                  Welcome back
                </h2>

                <p className="text-sm leading-relaxed text-slate-400">
                  Sign in to continue to your Flux dashboard
                  and manage your cloud infrastructure.
                </p>
              </div>

              {/* Google sign-in button */}
              <button
                type="button"
                  onClick={loginWithGoogle}
                  className="flex w-full items-center justify-center gap-3 rounded-xl bg-white px-5 py-4 font-semibold text-slate-900 transition duration-300 hover:bg-slate-200 active:scale-[0.98]"
>
                <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
                  <path fill="#EA4335" d="M24 9.5c3.5 0 6.3 1.2 8.4 3.2l6.2-6.2C34.8 2.5 29.9 0 24 0 14.6 0 6.6 5.4 2.7 13.2l7.3 5.7C11.8 13.1 17.4 9.5 24 9.5Z"/>
                  <path fill="#4285F4" d="M46.1 24.5c0-1.6-.2-3.1-.5-4.5H24v9h12.4c-.6 3-2.3 5.5-4.9 7.2l7.3 5.7c4.6-4.2 7.3-10.3 7.3-17.4Z"/>
                  <path fill="#FBBC05" d="M10 28.8c-.5-1.5-.8-3.1-.8-4.8s.3-3.3.8-4.8l-7.3-5.7C1 17 .1 20.4.1 24s.9 7 2.6 10.5l7.3-5.7Z"/>
                  <path fill="#34A853" d="M24 48c5.9 0 10.9-1.9 14.5-5.1l-7.3-5.7c-2 1.3-4.4 2.1-7.2 2.1-6.6 0-12.2-3.6-14-9.4l-7.3 5.7C6.6 43.4 14.6 48 24 48Z"/>
                </svg>
                Continue with Google
              </button>

              {/* Divider */}
              <div className="my-8 flex items-center gap-4">
                <div className="h-px flex-1 bg-white/10" />
                <span className="text-[10px] tracking-[0.2em] text-slate-500">
                  SECURE ACCESS
                </span>
                <div className="h-px flex-1 bg-white/10" />
              </div>

              {/* Security note */}
              <div className="rounded-xl border border-violet-400/10 bg-violet-500/[0.06] p-4">
                <div className="flex items-start gap-3">
                  <span className="text-lg text-violet-300">⛨</span>
                  <div>
                    <p className="mb-1 text-sm font-medium text-slate-200">
                      Your access, protected.
                    </p>
                    <p className="text-xs leading-relaxed text-slate-500">
                      Flux is designed to use secure authentication
                      and read-only AWS access for infrastructure scanning.
                    </p>
                  </div>
                </div>
              </div>

            </div>

            <p className="mt-7 text-center text-xs text-slate-600">
              © 2026 Flux · Cloud visibility made smarter.
            </p>

          </div>
        </section>
      </div>
    </div>
  )
}

export default Login
