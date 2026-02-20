import axios from 'axios';
import { getConfig } from './config.js';

function getBaseURL() {
  return getConfig('baseUrl') || 'https://phantauth.net';
}

function getTenant() {
  return getConfig('tenant') || 'default';
}

async function request(endpoint, options = {}) {
  const baseURL = getBaseURL();
  try {
    const response = await axios({
      baseURL,
      url: endpoint,
      ...options
    });
    return response.data;
  } catch (error) {
    if (error.response?.data) {
      throw new Error(`API Error: ${JSON.stringify(error.response.data)}`);
    }
    throw new Error(`Request failed: ${error.message}`);
  }
}

/**
 * Generate a random user
 */
export async function generateUser(login = null) {
  const tenant = getTenant();
  const path = login ? `/user/${login}` : '/user';
  return await request(`/${tenant}${path}`);
}

/**
 * Get user by login
 */
export async function getUser(login) {
  const tenant = getTenant();
  return await request(`/${tenant}/user/${login}`);
}

/**
 * Generate a random team
 */
export async function generateTeam(name = null) {
  const tenant = getTenant();
  const path = name ? `/team/${name}` : '/team';
  return await request(`/${tenant}${path}`);
}

/**
 * Get team by name
 */
export async function getTeam(name) {
  const tenant = getTenant();
  return await request(`/${tenant}/team/${name}`);
}

/**
 * Get team members
 */
export async function getTeamMembers(name) {
  const tenant = getTenant();
  return await request(`/${tenant}/team/${name}/members`);
}

/**
 * Generate a random domain
 */
export async function generateDomain(name = null) {
  const tenant = getTenant();
  const path = name ? `/domain/${name}` : '/domain';
  return await request(`/${tenant}${path}`);
}

/**
 * Get tenant info
 */
export async function getTenantInfo(tenantName = null) {
  const tenant = tenantName || getTenant();
  return await request(`/${tenant}`);
}

/**
 * Get tenant logo
 */
export async function getTenantLogo(tenantName = null) {
  const tenant = tenantName || getTenant();
  return `${getBaseURL()}/${tenant}/logo`;
}
