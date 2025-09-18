#!/usr/bin/env tsx

import 'dotenv/config';
import { $ } from 'zx';

console.log('AI Dev Buddy - Starting up...');

// Load and validate environment variables
const requiredEnvVars = {
  GITHUB_TOKEN: process.env.GITHUB_TOKEN,
  ALFRED_TOKEN: process.env.ALFRED_TOKEN,
  JIRA_TOKEN: process.env.JIRA_TOKEN,
  JIRA_EMAIL: process.env.JIRA_EMAIL,
  JIRA_BASE_URL: process.env.JIRA_BASE_URL,
};

// Check for missing environment variables
const missingVars = Object.entries(requiredEnvVars)
  .filter(([, value]) => !value)
  .map(([key]) => key);

if (missingVars.length > 0) {
  console.error('❌ Missing required environment variables:');
  console.error(`   ${missingVars.join(', ')}`);
  console.error('');
  console.error('💡 Copy .env.example to .env and fill in your tokens:');
  console.error('   cp .env.example .env');
  process.exit(1);
}

console.log('✅ Environment variables loaded successfully');
console.log(`🔧 GitHub token: ${requiredEnvVars.GITHUB_TOKEN?.substring(0, 10)}...`);
console.log(`🤖 Alfred token: ${requiredEnvVars.ALFRED_TOKEN?.substring(0, 10)}...`);
console.log(`🎫 Jira token: ${requiredEnvVars.JIRA_TOKEN?.substring(0, 10)}...`);
console.log(`📧 Jira email: ${requiredEnvVars.JIRA_EMAIL}`);
console.log(`🌐 Jira URL: ${requiredEnvVars.JIRA_BASE_URL}`);

// Example zx usage
const result = await $`echo "Hello from zx!"`;
console.log(result.stdout.trim());