import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/home/Home"
import Dashboard from "./pages/dashboard/Dashboard"
import Progress from "./pages/progress/Progress"
import { PrivacyPolicy, AccountDeletion } from "./pages/legal/Legal"
import AdminPanel from "./pages/admin/adminPanel/AdminPanel"
import UsersTable from "./pages/admin/adminTables/usersTable/UsersTable"
import { ToastContainer } from "react-toastify"
import NotFound from "./pages/notFound/NotFound"
import Login from "./features/forms/login/Login"
import SignUp from "./features/forms/signup/SignUp"
import LanguagePicker from "./features/language/LanguagePicker"
import { useEffect } from "react"
import { indentifyUserRole } from "./api/users"
import { useAuth } from "./context/Context"
import { useLanguage } from "./context/LanguageContext"
import './style/App.scss'

function App() {
  const { userRole, setUserRole } = useAuth();
  const { lang, t, dir } = useLanguage();

  const isLogIn = userRole !== null && userRole !== undefined;

  useEffect(() => {
    document.title = t.meta.title;
  }, [t.meta.title]);

  useEffect(() => {
    if (!lang) return;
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
  }, [setUserRole, lang])

  if (!lang) {
    return <LanguagePicker />;
  }

  return (
    <div className="app">
      <BrowserRouter>
        <ToastContainer position={dir === 'rtl' ? 'bottom-right' : 'bottom-left'} rtl={dir === 'rtl'} />
        <Routes>
          <Route path="*" element={<NotFound />} />
          <Route path="/" element={<Home />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/account-deletion" element={<AccountDeletion />} />
          {!isLogIn && (
            <>
              <Route path="/signup" element={<SignUp />} />
              <Route path="/login" element={<Login />} />
            </>
          )}
          {isLogIn && (
            <>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/progress" element={<Progress />} />
            </>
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
