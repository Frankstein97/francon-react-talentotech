import React from 'react';
import { Navigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { useAuthContext } from '../context/AuthContext'; 

function ProtectedRoute({ children, soloAdmin = false, soloUser = false }) {

    // Get authentication status and user permission from AuthContext
    const { estaLogueado, permiso } = useAuthContext();

    // 1. Check if user is logged in
    if (!estaLogueado) {
        // If not logged in, redirect to the login page
        return <Navigate to="/ingresa" />;
    }

    // 2. Check for Admin Access Requirement
    if (soloAdmin && permiso !== "admin") {
        // Show non-blocking alert before redirecting
        Swal.fire({
            title: "Acceso Denegado",
            text: "Debe estar logueado como administrador. Por favor, cierre su sesión de usuario.",
            icon: "error",
            confirmButtonText: "Entendido"
        });
        // Redirect to a safe page (e.g., products)
        return <Navigate to="/productos" />;
    }

    // 3. Check for User Access Requirement
    if (soloUser && permiso !== "user") {
        // Show non-blocking alert before redirecting
        Swal.fire({
            title: "Acceso Denegado",
            text: "Debe estar logueado como usuario. Por favor, cierre su sesión de administrador.",
            icon: "error",
            confirmButtonText: "Entendido"
        });
        // Redirect to a safe page (e.g., admin dashboard)
        return <Navigate to="/administracion" />;
    }

    // If all checks pass, grant access to the requested component
    return children;
}

export default ProtectedRoute;