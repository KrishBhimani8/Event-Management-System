
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";  
import Layout from "./components/Layout";
import { Toaster } from "sonner";
import Dashboard from "./pages/dashboard"; 


function App() {
        const isLoggedIn = localStorage.getItem("loggedIn") === "true";
        const userInfo = JSON.parse(localStorage.getItem("userInfo"));
        const isStudent = isLoggedIn && userInfo?.role === "Student";
return (

    <main className="min-h-screen bg-gray-100">
    <Routes>
        <Route path="/log-in" element={<Login />} />
        <Route element={<Layout />}>
        {!isLoggedIn && (
            <Route path="/log-in" element={<Login />} />
        )}

        <Route path="/dashboard" element= {
            isStudent && userInfo?.role === "Student" ? ( <Dashboard /> 
            ) : (
            <Navigate to = "/log-in" />
        )
    }
/>
        </Route>
        <Route path="/" element={<Navigate to ={isLoggedIn ?"/dashboard":"/log-in"}/>} 
        />
        <Route path="*" element={<Navigate to="/" />} />
    </Routes>

    <Toaster richColors />
    </main>
);
}

export default App;



