import React, { useEffect, useRef } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const ROLE_HOME_MAP = {
  customer: '/customer',
  staff: '/staff',
  management: '/management',
  admin: '/admin'
};

/**
 * Role-Based Route Guard
 * Enforces authentication and strict role separation across Customer,
 * Service Provider (Staff), Apartment Management, and Admin portals.
 */
export default function ProtectedRoute({ allowedRoles = [], redirectUnauthTo = '/login', children }) {
  const { currentRole, currentUser, isAdminAuthorized, showToast } = useApp();
  const location = useLocation();
  const warnedRef = useRef('');

  const isAuthenticated = Boolean(currentUser && currentRole && currentRole !== 'guest');
  const roleMatchesUser = Boolean(currentUser && currentUser.role === currentRole);
  const isRoleAllowed = allowedRoles.length === 0 || allowedRoles.includes(currentRole);

  // Admin routes require verified membership in the authorized admin directory
  const adminRequired = allowedRoles.includes('admin');
  const passesAdminCheck = !adminRequired || isAdminAuthorized;

  const isAuthorized = isAuthenticated && roleMatchesUser && isRoleAllowed && passesAdminCheck;

  useEffect(() => {
    if (!isAuthorized && isAuthenticated && warnedRef.current !== location.pathname) {
      warnedRef.current = location.pathname;
      if (adminRequired) {
        showToast('Access Denied: Only authorized Admin accounts can access the Admin Portal.', 'error');
      } else {
        showToast('Access Restricted: Redirected to your authorized workspace.', 'error');
      }
    }
  }, [isAuthorized, isAuthenticated, adminRequired, location.pathname, showToast]);

  if (!isAuthenticated || !roleMatchesUser) {
    return <Navigate to={redirectUnauthTo} state={{ from: location.pathname }} replace />;
  }

  if (!isRoleAllowed || !passesAdminCheck) {
    const safeDestination = ROLE_HOME_MAP[currentRole] || '/';
    return <Navigate to={safeDestination} replace />;
  }

  return children || <Outlet />;
}
