
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { appShellStyles } from '@/assets/dummyStyles';
import { useAuth } from '@/context/AuthContext';

const AppShell = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();
  const { signOut, user } = useAuth();

  const [scrolled, setScrolled] = useState(false);

  // Header scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Logout
  const logout = async () => {
    try {
      await signOut();
    } catch (error) {
      console.warn('Signout error:', error);
    }

    router.push('/');
  };

  // Display name helper
  const displayName = (() => {
    if (!user) return "User";

    const name = user.name || "";

    return name.trim() || (user.email || "").split?.("@")?.[0] || "User";
  })();

  const firstName = () => {
    const parts = displayName.split(" ").filter(Boolean);
    return parts.length ? parts[0] : displayName;
  };

  const initials = () => {
    const parts = displayName.split(" ").filter(Boolean);

    if (parts.length === 1) {
      return parts[0].charAt(0).toUpperCase();
    }

    return (
      parts[0].charAt(0) +
      parts[parts.length - 1].charAt(0)
    ).toUpperCase();
  };

  // Create Icon
  const CreateIcon = ({ className = "w-5 h-5" }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="16" />
      <line x1="8" y1="12" x2="16" y2="12" />
    </svg>
  );

  // Logout Icon
  const LogoutIcon = ({ className = "w-5 h-5" }) => (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );

  return (
    <div className={appShellStyles.root}>
      <div className={appShellStyles.layout}>

        {/* Main Content */}
        <div className="flex-1 min-w-0">

          {/* Header */}
          <header
            className={`${appShellStyles.header} ${
              scrolled
                ? appShellStyles.headerScrolled
                : appShellStyles.headerNotScrolled
            }`}
          >

            {/* Welcome Section */}
            <div className={appShellStyles.headerTopSection}>
              <div className={appShellStyles.headerContent}>

                <div className={appShellStyles.welcomeContainer}>
                  <h2 className={appShellStyles.welcomeTitle}>
                    Welcome back,{" "}
                    <span className={appShellStyles.welcomeName}>
                      {firstName()}
                    </span>
                  </h2>

                  <p className={appShellStyles.welcomeSubtitle}>
                    Ready to create invoice
                  </p>
                </div>

              </div>
            </div>

            {/* Header Actions */}
            <div className={appShellStyles.headerActions}>

              {/* Create Invoice */}
              <button
                onClick={() => router.push("/app/create-invoice")}
                className={appShellStyles.ctaButton}
              >
                <CreateIcon className={appShellStyles.ctaIcon} />

                <span className="hidden xs:inline">
                  Create Invoice
                </span>

                <span className="xs:hidden">
                  Create
                </span>
              </button>

              {/* User Information */}
              <div className={appShellStyles.userSectionDesktop}>

                <div className={appShellStyles.userInfo}>
                  <div className={appShellStyles.userName}>
                    {displayName}
                  </div>

                  <div className={appShellStyles.userEmail}>
                    {user?.email}
                  </div>
                </div>

                <div className={appShellStyles.userAvatarContainer}>
                  <div className={appShellStyles.userAvatar}>
                    {initials()}

                    <div className={appShellStyles.userAvatarBorder} />
                  </div>

                  <div className={appShellStyles.userStatus}></div>
                </div>

              </div>

              {/* Logout */}
              <button
                onClick={logout}
                className="flex items-center gap-2 rounded-xl px-3 py-2 text-red-600 hover:bg-red-50 transition-colors"
                aria-label="Logout"
              >
                <LogoutIcon className="w-5 h-5" />

                <span className="hidden sm:inline">
                  Logout
                </span>
              </button>

            </div>
          </header>

          {/* Page Content */}
          <main className={appShellStyles.main}>
            <div className={appShellStyles.mainContainer}>
              {children}
            </div>
          </main>

        </div>
      </div>
    </div>
  );
};

export default AppShell;
