// src/logger/custom-logger.service.ts
import { LoggerService } from '@nestjs/common';
import * as os from 'os';

import chalk from 'chalk';

const logger = console.log;

export class CustomLogger implements LoggerService {
    constructor(
        private readonly context: string,
    ) { }
    private formatMessage(level: string, message: string, context?: string) {
        const timestamp = new Date().toISOString();
        const hostname = os.hostname();
        const ctx = this.context ? `[${this.context}]` : '';
        return `${timestamp} | ${hostname} | ${level.toUpperCase()} ${ctx} : ${message}`;
    }

    log(message: string, context?: string) {
        logger(chalk.blueBright(this.formatMessage('info', message, context)));
    }

    error(message: string, trace?: string, context?: string) {
        console.error(chalk.red(this.formatMessage('error', message, context)));
        if (trace) console.error(trace);
    }

    warn(message: string, context?: string) {
        console.warn(chalk.yellow(this.formatMessage('warn', message, context)));
    }

    debug(message: string, context?: string) {
        console.debug(chalk.magenta(this.formatMessage('debug', message, context)));
    }

    verbose(message: string, context?: string) {
        console.info(chalk.cyan(this.formatMessage('verbose', message, context)));
    }
}
