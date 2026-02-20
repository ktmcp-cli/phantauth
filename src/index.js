import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { getConfig, setConfig } from './config.js';
import {
  generateUser,
  getUser,
  generateTeam,
  getTeam,
  getTeamMembers,
  generateDomain,
  getTenantInfo,
  getTenantLogo
} from './api.js';

const program = new Command();

// ============================================================
// Helpers
// ============================================================

function printSuccess(message) {
  console.log(chalk.green('✓') + ' ' + message);
}

function printError(message) {
  console.error(chalk.red('✗') + ' ' + message);
}

function printJson(data) {
  console.log(JSON.stringify(data, null, 2));
}

async function withSpinner(message, fn) {
  const spinner = ora(message).start();
  try {
    const result = await fn();
    spinner.stop();
    return result;
  } catch (error) {
    spinner.stop();
    throw error;
  }
}

// ============================================================
// Program metadata
// ============================================================

program
  .name('phantauth')
  .description(chalk.bold('PhantAuth CLI') + ' - Random user generator and OpenID Connect provider')
  .version('1.0.0');

// ============================================================
// CONFIG
// ============================================================

const configCmd = program.command('config').description('Manage CLI configuration');

configCmd
  .command('set')
  .description('Set configuration values')
  .option('--base-url <url>', 'PhantAuth base URL')
  .option('--tenant <name>', 'Default tenant name')
  .action((options) => {
    if (options.baseUrl) {
      setConfig('baseUrl', options.baseUrl);
      printSuccess('Base URL set');
    }
    if (options.tenant) {
      setConfig('tenant', options.tenant);
      printSuccess('Tenant set');
    }
    if (!options.baseUrl && !options.tenant) {
      printError('No options provided. Use --base-url or --tenant');
    }
  });

configCmd
  .command('show')
  .description('Show current configuration')
  .action(() => {
    const baseUrl = getConfig('baseUrl');
    const tenant = getConfig('tenant');
    console.log(chalk.bold('\nPhantAuth CLI Configuration\n'));
    console.log('Base URL: ', chalk.cyan(baseUrl));
    console.log('Tenant:   ', chalk.cyan(tenant));
    console.log('');
  });

// ============================================================
// USER
// ============================================================

const userCmd = program.command('user').description('Generate and fetch users');

userCmd
  .command('generate [login]')
  .description('Generate a random user (optionally with specific login)')
  .option('--json', 'Output as JSON')
  .action(async (login, options) => {
    try {
      const data = await withSpinner('Generating user...', () => generateUser(login));

      if (options.json) {
        printJson(data);
        return;
      }

      console.log(chalk.bold('\nGenerated User\n'));
      console.log('Name:     ', chalk.cyan(data.name || data.sub));
      console.log('Email:    ', chalk.cyan(data.email));
      console.log('Login:    ', chalk.cyan(data.preferred_username || data.sub));
      console.log('Profile:  ', chalk.dim(data.profile));
      console.log('');
    } catch (error) {
      printError(error.message);
      process.exit(1);
    }
  });

userCmd
  .command('get <login>')
  .description('Get user by login')
  .option('--json', 'Output as JSON')
  .action(async (login, options) => {
    try {
      const data = await withSpinner(`Fetching user ${login}...`, () => getUser(login));

      if (options.json) {
        printJson(data);
        return;
      }

      console.log(chalk.bold('\nUser Details\n'));
      console.log('Name:     ', chalk.cyan(data.name || data.sub));
      console.log('Email:    ', chalk.cyan(data.email));
      console.log('Login:    ', chalk.cyan(data.preferred_username || data.sub));
      console.log('Picture:  ', chalk.dim(data.picture));
      console.log('');
    } catch (error) {
      printError(error.message);
      process.exit(1);
    }
  });

// ============================================================
// TEAM
// ============================================================

const teamCmd = program.command('team').description('Generate and fetch teams');

teamCmd
  .command('generate [name]')
  .description('Generate a random team (optionally with specific name)')
  .option('--json', 'Output as JSON')
  .action(async (name, options) => {
    try {
      const data = await withSpinner('Generating team...', () => generateTeam(name));

      if (options.json) {
        printJson(data);
        return;
      }

      console.log(chalk.bold('\nGenerated Team\n'));
      console.log('Name:     ', chalk.cyan(data.name));
      console.log('Profile:  ', chalk.dim(data.profile));
      console.log('Logo:     ', chalk.dim(data.logo));
      console.log('');
    } catch (error) {
      printError(error.message);
      process.exit(1);
    }
  });

teamCmd
  .command('get <name>')
  .description('Get team by name')
  .option('--json', 'Output as JSON')
  .action(async (name, options) => {
    try {
      const data = await withSpinner(`Fetching team ${name}...`, () => getTeam(name));

      if (options.json) {
        printJson(data);
        return;
      }

      console.log(chalk.bold('\nTeam Details\n'));
      console.log('Name:     ', chalk.cyan(data.name));
      console.log('Profile:  ', chalk.dim(data.profile));
      console.log('Logo:     ', chalk.dim(data.logo));
      console.log('');
    } catch (error) {
      printError(error.message);
      process.exit(1);
    }
  });

teamCmd
  .command('members <name>')
  .description('Get team members')
  .option('--json', 'Output as JSON')
  .action(async (name, options) => {
    try {
      const data = await withSpinner(`Fetching members of ${name}...`, () => getTeamMembers(name));

      if (options.json) {
        printJson(data);
        return;
      }

      console.log(chalk.bold(`\nTeam Members: ${name}\n`));
      if (Array.isArray(data)) {
        data.forEach((member, idx) => {
          console.log(`${idx + 1}. ${chalk.cyan(member.name || member.sub)} (${member.email})`);
        });
      } else {
        console.log(chalk.yellow('No members found'));
      }
      console.log('');
    } catch (error) {
      printError(error.message);
      process.exit(1);
    }
  });

// ============================================================
// DOMAIN
// ============================================================

program
  .command('domain [name]')
  .description('Generate a random domain')
  .option('--json', 'Output as JSON')
  .action(async (name, options) => {
    try {
      const data = await withSpinner('Generating domain...', () => generateDomain(name));

      if (options.json) {
        printJson(data);
        return;
      }

      console.log(chalk.bold('\nGenerated Domain\n'));
      console.log('Name:     ', chalk.cyan(data.name));
      console.log('');
    } catch (error) {
      printError(error.message);
      process.exit(1);
    }
  });

// ============================================================
// TENANT
// ============================================================

program
  .command('tenant [name]')
  .description('Get tenant information')
  .option('--json', 'Output as JSON')
  .action(async (name, options) => {
    try {
      const data = await withSpinner('Fetching tenant info...', () => getTenantInfo(name));

      if (options.json) {
        printJson(data);
        return;
      }

      console.log(chalk.bold('\nTenant Information\n'));
      console.log('Name:     ', chalk.cyan(data.name || name || 'default'));
      console.log('Logo:     ', chalk.dim(getTenantLogo(name)));
      console.log('');
    } catch (error) {
      printError(error.message);
      process.exit(1);
    }
  });

// ============================================================
// Parse
// ============================================================

program.parse(process.argv);

if (process.argv.length <= 2) {
  program.help();
}
