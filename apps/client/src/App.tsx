import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/home/Home"
import Dashboard from "./pages/dashboard/Dashboard"
import AdminPanel from "./pages/admin/adminPanel/AdminPanel"
import UsersTable from "./pages/admin/adminTables/usersTable/UsersTable"
import { ToastContainer } from "react-toastify"
import NotFound from "./pages/notFound/NotFound"
import Login from "./features/forms/login/Login"
import SignUp from "./features/forms/signup/SignUp"
import { useEffect } from "react"
import { indentifyUserRole } from "./api/users"
import { useAuth } from "./context/Context"
import './style/App.scss'

function App() {
  const { userRole, setUserRole } = useAuth();

  const isLogIn = userRole !== null && userRole !== undefined;

  useEffect(() => {
    const check = async () => {
      try {
        const role = await indentifyUserRole();
        setUserRole(role);
      } catch (error) {
        console.error(error);
        setUserRole(null);
      }
    }
    check();
  }, [setUserRole])

  return (
    <div className="app">
      <BrowserRouter>
        <ToastContainer position="bottom-left" />
        <Routes>
          <Route path="*" element={<NotFound />} />
          <Route path="/" element={<Home />} />
          {!isLogIn && (
            <>
              <Route path="/signup" element={<SignUp />} />
              <Route path="/login" element={<Login />} />
            </>
          )}
          {isLogIn && (
            <Route path="/dashboard" element={<Dashboard />} />
          )}
          {userRole === "admin" && (
            <>
              <Route path="/adminPanel" element={<AdminPanel />} />
              <Route path="/usersTable" element={<UsersTable />} />
            </>
          )}
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
