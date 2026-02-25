/**
 * Frontend configuration for llmexpert.io landing page
 */

// API path constants
export const API_AUTH_LOGIN_PATH = '/auth/login';
export const API_AUTH_SIGNUP_PATH = '/auth/login?screen_hint=signup';
export const API_ADMIN_PATH = '/admin';
export const API_CONTACT_PATH = '/_contact';

// Environment
export const ENVIRONMENT = process.env.NODE_ENV || 'development';
