"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "./Providers";
import Icon from "./Icon";
import { ADMIN_HOST } from "@/lib/hosts";
export default function Header({ settings }) {
  const {
    cartCount,
    currentUser,
    isAdmin,
    inStoreApp,
    openCartDrawer,
    wishlistCount,
  } = useStore();
  const path = usePathname() || "";
  // Keep the customer-only quick links out of the separate Admin app's sign-in flow.
  const showStoreMobileNav =
    !path.startsWith("/auth") && !path.startsWith("/reset-password");
  // Signing in from a page comes back to it (the shop's home is the default).
  const signIn =
    path === "/" || path.startsWith("/auth")
      ? "/auth"
      : `/auth?next=${encodeURIComponent(path)}`;
  return (
    <>
      <div className="announcement">
        <span>THE EVERYDAY, ELEVATED.</span>
        <span>
          Cash on delivery <span className="announcement-dot">·</span> Order
          with confidence
        </span>
      </div>
      <header
        className={`site-header${showStoreMobileNav ? " store-header" : ""}`}
      >
        <div className="container header-inner">
          <Link href="/" className="brand">
            <span className="brand-mark" aria-hidden="true">
              {settings.logoInitial || "A"}
            </span>
            <span>
              <strong>{settings.storeName || "Al-Ammar"}</strong>
              <small>THE EVERYDAY STORE</small>
            </span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            <Link
              href="/#collection"
              aria-current={path === "/" ? "page" : undefined}
            >
              The collection
            </Link>
            <Link href="/#categories">Categories</Link>
            <Link href="/faq">Help</Link>
          </nav>
          <div className="header-actions">
            <Link
              className="shop-search"
              href="/#product-search"
              aria-label="Search products"
            >
              <Icon name="search" size={21} />
            </Link>
            {isAdmin && !inStoreApp && (
              <a
                className="icon-button"
                href={`https://${ADMIN_HOST}/admin`}
                aria-label="Open store dashboard"
              >
                <Icon name="dashboard" />
              </a>
            )}
            <Link
              className="account-link"
              href="/track"
              aria-label="Track your order"
              aria-current={path === "/track" ? "page" : undefined}
            >
              <Icon name="local_shipping" size={21} />
              <span className="hide-narrow">Track order</span>
            </Link>
            <Link
              className="account-link"
              href={currentUser ? "/account" : signIn}
              aria-label={currentUser ? "My account" : "Sign in"}
            >
              <Icon name="person" size={21} />
              <span className="hide-narrow">
                {currentUser ? "My account" : "Sign in"}
              </span>
            </Link>
            <Link
              className="account-link wishlist-indicator"
              href="/wishlist"
              aria-label={`Wishlist, ${wishlistCount} saved item${wishlistCount === 1 ? "" : "s"}`}
              aria-current={path === "/wishlist" ? "page" : undefined}
            >
              <Icon
                name={wishlistCount ? "favorite" : "favorite_border"}
                fill={wishlistCount > 0}
                size={20}
                style={{ color: "var(--brick, #aa4d38)" }}
              />
              <span className="wishlist-label">Wishlist</span>
              {wishlistCount > 0 && (
                <span className="cart-count wishlist-count">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link
              className="cart-link"
              href="/cart"
              onClick={(e) => {
                e.preventDefault();
                openCartDrawer();
              }}
              aria-label={`Basket, ${cartCount} items`}
            >
              <Icon name="shopping_cart" size={20} />
              <span className="hide-narrow">Basket</span>
              <span className="cart-count">{cartCount}</span>
            </Link>
          </div>
        </div>
        {showStoreMobileNav && (
          <nav className="mobile-nav" aria-label="Quick shopping navigation">
            <Link href="/" aria-current={path === "/" ? "page" : undefined}>
              <Icon name="home" size={18} />
              <span>Shop</span>
            </Link>
            <Link href="/#categories">
              <Icon name="inventory_2" size={18} />
              <span>Browse</span>
            </Link>
            <Link
              href="/track"
              aria-current={path === "/track" ? "page" : undefined}
            >
              <Icon name="local_shipping" size={18} />
              <span>Track</span>
            </Link>
            <Link
              href={currentUser ? "/account" : signIn}
              aria-current={path === "/account" ? "page" : undefined}
            >
              <Icon name="person" size={18} />
              <span>Account</span>
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}
