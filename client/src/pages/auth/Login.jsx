import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link, useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
import { login } from "../../redux/reducer/authSlice"

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" })
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error } = useSelector((state) => state.auth)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await dispatch(login(form))
    if (res.meta.requestStatus === "fulfilled") {
      toast.success("Login successful")
      navigate("/")
    } else {
      toast.error(res.payload)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-gray-100 via-white to-gray-200 px-4">
      <div className="bg-white border border-gray-300 p-10 rounded-xl shadow-xl w-full max-w-md space-y-8">
        <h2 className="text-4xl font-extrabold text-center text-gray-700 tracking-tight">
          Hello Again
        </h2>
        <p className="text-center text-gray-500 text-sm">Login to your account</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          
          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-lg hover:from-indigo-600 hover:to-purple-700 transition duration-300 shadow-md"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
          <div className="text-center text-sm text-gray-600">
            Don&apos;t have an account?{" "}
            <Link
              to="/register"
              className="text-purple-600 hover:text-purple-800 font-medium transition"
            >
              Sign Up
            </Link>
          </div>
        </form>

        {error && <p className="text-red-600 text-center text-sm font-medium">
          {error}
          </p>}
      </div>
    </div>
  )
}

export default Login
