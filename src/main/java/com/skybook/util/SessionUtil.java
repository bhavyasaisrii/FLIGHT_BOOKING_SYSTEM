package com.skybook.util;

import jakarta.servlet.http.HttpSession;
import org.springframework.stereotype.Component;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

/**
 * Session utility - replaces localStorage functionality
 * Manages session data for authenticated users
 */
@Component
public class SessionUtil {

    private static final String USER_SESSION_KEY = "SKYBOOK_USER";
    private static final String CART_SESSION_KEY = "SKYBOOK_CART";
    private static final String SEARCH_PARAMS_KEY = "SKYBOOK_SEARCH_PARAMS";

    /**
     * Get current HTTP session
     */
    private static HttpSession getSession() {
        ServletRequestAttributes attr = (ServletRequestAttributes) RequestContextHolder.currentRequestAttributes();
        return attr.getRequest().getSession(true);
    }

    /**
     * Set attribute in session
     */
    public static void setAttribute(String key, Object value) {
        getSession().setAttribute(key, value);
    }

    /**
     * Get attribute from session
     */
    @SuppressWarnings("unchecked")
    public static <T> T getAttribute(String key) {
        return (T) getSession().getAttribute(key);
    }

    /**
     * Remove attribute from session
     */
    public static void removeAttribute(String key) {
        getSession().removeAttribute(key);
    }

    /**
     * Clear all session data
     */
    public static void clearSession() {
        getSession().invalidate();
    }

    /**
     * Check if session has attribute
     */
    public static boolean hasAttribute(String key) {
        return getSession().getAttribute(key) != null;
    }

    /**
     * Set user in session
     */
    public static void setUser(Object user) {
        setAttribute(USER_SESSION_KEY, user);
    }

    /**
     * Get user from session
     */
    public static <T> T getUser() {
        return getAttribute(USER_SESSION_KEY);
    }

    /**
     * Remove user from session
     */
    public static void removeUser() {
        removeAttribute(USER_SESSION_KEY);
    }

    /**
     * Check if user is logged in
     */
    public static boolean isLoggedIn() {
        return hasAttribute(USER_SESSION_KEY);
    }

    /**
     * Set search parameters in session
     */
    public static void setSearchParams(Object searchParams) {
        setAttribute(SEARCH_PARAMS_KEY, searchParams);
    }

    /**
     * Get search parameters from session
     */
    public static <T> T getSearchParams() {
        return getAttribute(SEARCH_PARAMS_KEY);
    }

    /**
     * Get session ID
     */
    public static String getSessionId() {
        return getSession().getId();
    }

    /**
     * Set session timeout (in seconds)
     */
    public static void setSessionTimeout(int seconds) {
        getSession().setMaxInactiveInterval(seconds);
    }
}
